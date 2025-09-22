import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CompanyDocument = HydratedDocument<Company>;

@Schema({ timestamps: true })
export class Company {
  @Prop({ required: true })
  name: string;

  @Prop({ default: 'America/Bogota' })
  timezone: string;

  @Prop({ type: String, default: '01' })
  defaultProductCode: string;

  @Prop({ type: [String], default: [] })
  allowedProductCodes?: string[];
}
export const CompanySchema = SchemaFactory.createForClass(Company);