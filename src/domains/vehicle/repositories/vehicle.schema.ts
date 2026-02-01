import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type VehicleDocument = HydratedDocument<Vehicle>;

@Schema({ versionKey: false, timestamps: true })
export class Vehicle {
  @Prop()
  brand: string;

  @Prop()
  name: string;

  @Prop()
  yearFabrication: number;

  @Prop()
  yearLaunch: number;

  @Prop()
  price: string;

  @Prop()
  imageUrl: string;

  @Prop()
  model: string;

  @Prop()
  mileage: string;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.virtual('id').get(function () {
  return this._id.toHexString();
});
