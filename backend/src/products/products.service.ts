import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { FirebaseService } from '../firebase/firebase.service';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
    private firebase: FirebaseService,
  ) {}

  list(companyId: string) {
    return this.productModel.find({ companyId }).lean();
  }

  create(companyId: string, dto: any) {
    return this.productModel.create({ ...dto, companyId: new Types.ObjectId(companyId) });
  }

  update(companyId: string, id: string, dto: any) {
    return this.productModel.findOneAndUpdate({ _id: id, companyId }, { $set: dto }, { new: true });
  }

  async remove(companyId: string, id: string) {
    await this.productModel.deleteOne({ _id: id, companyId });
    return { ok: true };
  }

  async uploadPhoto(companyId: string, id: string, buffer: Buffer, contentType: string) {
    const product = await this.productModel.findOne({ _id: id, companyId });
    if (!product) throw new BadRequestException('Producto no existe');
    const path = `products/${companyId}/${id}.jpg`;
    const url = await this.firebase.uploadBuffer(path, buffer, contentType);
    product.photoUrl = url;
    await product.save();
    return { url };
  }
}