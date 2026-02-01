import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import dotenv from 'dotenv';
dotenv.config();

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VehicleModule } from './domains/vehicle/vehicle.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URL ?? ''),
    VehicleModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
