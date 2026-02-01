import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { VehicleController } from './vehicle.controller.js';
import { VehicleRepository } from './repositories/vehicle.repository.js';
import { Vehicle, VehicleSchema } from './repositories/vehicle.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Vehicle.name, schema: VehicleSchema }]),
  ],
  controllers: [VehicleController],
  providers: [VehicleRepository],
  exports: [VehicleRepository],
})
export class VehicleModule {}
