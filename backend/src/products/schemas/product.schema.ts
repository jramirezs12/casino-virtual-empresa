import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ type: Types.ObjectId, ref: 'Company', index: true, required: true })
  companyId: Types.ObjectId;

  @Prop({ required: true })
  code: string; // "01", "02" ...

  @Prop({ required: true })
  name: string;

  @Prop() description?: string;

  @Prop() photoUrl?: string;

  @Prop({ default: true })
  enabled: boolean;
}
export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ companyId: 1, code: 1 }, { unique: true });