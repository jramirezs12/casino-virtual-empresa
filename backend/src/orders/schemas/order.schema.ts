import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type DaySelection = {
  date: string; // yyyy-MM-dd
  productId: Types.ObjectId;
  delivered?: boolean;
};

export type OrderDocument = HydratedDocument<Order>;

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'Company', index: true, required: true })
  companyId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', index: true, required: true })
  userId: Types.ObjectId;

  @Prop({ required: true, index: true }) // YYYY-WW
  weekKey: string;

  @Prop({ type: Array, default: [] })
  days: DaySelection[];

  @Prop({ default: false })
  locked: boolean;
}
export const OrderSchema = SchemaFactory.createForClass(Order);
OrderSchema.index({ companyId: 1, userId: 1, weekKey: 1 }, { unique: true });