import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async listByCompany(companyId: string) {
    return this.userModel.find({ companyId, role: 'usuario' }).lean();
  }

  async create(dto: CreateUserDto) {
    const exists = await this.userModel.findOne({ email: dto.email.toLowerCase() });
    if (exists) throw new BadRequestException('Email ya existe');
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.userModel.create({
      fullName: dto.fullName,
      documentId: dto.documentId,
      email: dto.email.toLowerCase(),
      passwordHash,
      role: dto.role,
      companyId: new Types.ObjectId(dto.companyId),
    });
    return { id: user._id };
  }

  async update(companyId: string, id: string, dto: UpdateUserDto) {
    const updates: any = { ...dto };
    if (dto.password) {
      updates.passwordHash = await bcrypt.hash(dto.password, 10);
      delete updates.password;
    }
    return this.userModel.findOneAndUpdate(
      { _id: id, companyId },
      { $set: updates },
      { new: true },
    );
  }

  async remove(companyId: string, id: string) {
    await this.userModel.deleteOne({ _id: id, companyId });
    return { ok: true };
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email: email.toLowerCase(), active: true });
  }
}