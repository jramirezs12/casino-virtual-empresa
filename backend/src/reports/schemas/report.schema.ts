import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ReportDocument = HydratedDocument<Report>;

@Schema({ timestamps: true })
export class Report {
  @Prop({ type: Types.ObjectId, ref: 'Company', index: true, required: true })
  companyId: Types.ObjectId;

  @Prop({ required: true, index: true })
  weekKey: string;

  @Prop({ required: true })
  url: string;
}
export const ReportSchema = SchemaFactory.createForClass(Report);
ReportSchema.index({ companyId: 1, weekKey: 1 }, { unique: true });