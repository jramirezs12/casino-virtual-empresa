import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order } from './schemas/order.schema';
import { Product } from '../products/schemas/product.schema';
import { Company } from '../companies/schemas/company.schema';
import { MailerServiceX } from '../mailer/mailer.service';
import { getWeekDates } from '../common/utils/week.util';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(Product.name) private productModel: Model<Product>,
    @InjectModel(Company.name) private companyModel: Model<Company>,
    private mailer: MailerServiceX,
  ) {}

  getUserWeek(userId: string, companyId: string, weekKey: string) {
    return this.orderModel.findOne({ userId, companyId, weekKey }).lean();
  }

  async upsertProgram(user: any, dto: { weekKey: string; days: { date: string; productId: string }[] }) {
    if (dto.days.length > 6) throw new BadRequestException('Máximo 6 días');
    const productIds = dto.days.map(d => new Types.ObjectId(d.productId));
    const validCount = await this.productModel.countDocuments({ _id: { $in: productIds }, companyId: user.companyId, enabled: true });
    if (validCount !== productIds.length) throw new BadRequestException('Producto inválido o deshabilitado');

    const order = await this.orderModel.findOneAndUpdate(
      { companyId: user.companyId, userId: user.sub, weekKey: dto.weekKey, locked: { $ne: true } },
      { $set: { days: dto.days } },
      { upsert: true, new: true },
    );

    if (user.email) {
      const list = dto.days.map(d => `<li>${d.date}</li>`).join('');
      await this.mailer.send(user.email, 'Confirmación de programación de almuerzos',
        `<p>Se registraron tus selecciones para la semana ${dto.weekKey}:</p><ul>${list}</ul>`);
    }
    return order;
  }

  getCompanyWeek(companyId: string, weekKey: string) {
    return this.orderModel.find({ companyId, weekKey }).lean();
  }

  async assignDefaultsForMissing(companyId: Types.ObjectId, weekKey: string) {
    const company = await this.companyModel.findById(companyId).lean();
    if (!company) return;
    const defaultProduct = await this.productModel.findOne({ companyId, code: company.defaultProductCode, enabled: true }).lean();
    if (!defaultProduct) return;
    const weekDates = getWeekDates(weekKey, company.timezone || process.env.DEFAULT_TZ || 'America/Bogota');

    // Usuarios que no tienen order para esa semana
    const existing = await this.orderModel.find({ companyId, weekKey }).select('userId').lean();
    const existingIds = new Set(existing.map(e => String(e.userId)));

    // Para evitar depender del módulo de usuarios aquí, realizamos una búsqueda directa
    const UserModel = (this.orderModel.db as any).model('User');
    const users = await UserModel.find({ companyId, role: 'usuario', active: true }).select('_id').lean();

    const missing = users.filter(u => !existingIds.has(String(u._id)));
    if (!missing.length) return;

    const defaultDays = weekDates.slice(0, 6).map(d => ({ date: d, productId: defaultProduct._id })); // 6 días laborales (domingo descanso)
    const docs = missing.map(u => ({
      companyId,
      userId: u._id,
      weekKey,
      days: defaultDays,
      locked: false,
    }));
    if (docs.length) await this.orderModel.insertMany(docs);
  }

  async lockWeek(companyId: Types.ObjectId, weekKey: string) {
    await this.orderModel.updateMany({ companyId, weekKey }, { $set: { locked: true } });
  }

  async toggleDelivered(companyId: string, payload: { userId: string; weekKey: string; date: string; delivered: boolean }) {
    const order = await this.orderModel.findOne({ companyId, userId: payload.userId, weekKey: payload.weekKey });
    if (!order) throw new BadRequestException('No existe programación');
    order.days = order.days.map(d => d.date === payload.date ? { ...d, delivered: payload.delivered } as any : d);
    await order.save();
    return { ok: true };
  }
}