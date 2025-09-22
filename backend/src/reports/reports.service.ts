import { Injectable } from '@nestjs/common';
import { stringify } from 'csv-stringify/sync';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order } from '../orders/schemas/order.schema';
import { Product } from '../products/schemas/product.schema';
import { FirebaseService } from '../firebase/firebase.service';
import { Report } from './schemas/report.schema';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(Product.name) private productModel: Model<Product>,
    @InjectModel(Report.name) private reportModel: Model<Report>,
    private firebase: FirebaseService,
  ) {}

  async ensureCompanyWeekCsv(companyId: Types.ObjectId, weekKey: string) {
    const existing = await this.reportModel.findOne({ companyId, weekKey }).lean();
    if (existing) return existing;

    const orders = await this.orderModel.find({ companyId, weekKey }).lean();
    const productIds = Array.from(new Set(orders.flatMap(o => o.days.map(d => String(d.productId)))));
    const products = await this.productModel.find({ _id: { $in: productIds } }).lean();
    const productMap = new Map(products.map(p => [String(p._id), p]));

    const rows = [['userId','weekKey','date','productCode','productName','delivered']];
    for (const o of orders) {
      for (const d of o.days) {
        const p = productMap.get(String(d.productId));
        rows.push([String(o.userId), o.weekKey, d.date, p?.code || '', p?.name || '', d.delivered ? 'yes' : 'no']);
      }
    }
    const csv = stringify(rows);
    const path = `${process.env.REPORTS_STORAGE_PREFIX || 'reports'}/${String(companyId)}/${weekKey}.csv`;
    const url = await this.firebase.uploadBuffer(path, Buffer.from(csv), 'text/csv');
    const report = await this.reportModel.create({ companyId, weekKey, url });
    return report.toObject();
  }

  getReport(companyId: string, weekKey: string) {
    return this.reportModel.findOne({ companyId, weekKey }).lean();
  }
}