import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Vehicle } from './vehicle.schema.js';
import { VehicleDto } from '../dto/vehicle.dto.js';
import { FilterVehicleDto } from '../dto/filter-vehicle.dto.js';
import { VehicleEntity } from '../domain/entities/vehicle.entity.js';
import { IVehicleRepository } from './vehicle.repository.interface.js';

@Injectable()
export class VehicleRepository implements IVehicleRepository {
  constructor(
    @InjectModel(Vehicle.name) private vehicleModel: Model<Vehicle>,
  ) {}

  async create(entity: VehicleEntity): Promise<VehicleDto> {
    const data = await this.vehicleModel.create({
      ...entity,
      price: entity.price?.replaceAll('R$ ', '')?.replaceAll(/[.,]/g, ''),
    });
    return data;
  }

  async findAll(filters: FilterVehicleDto): Promise<Array<VehicleDto>> {
    const matchFilters = { ...filters };
    delete matchFilters.limit;
    delete matchFilters.offset;
    delete matchFilters.t;
    delete matchFilters.order;

    const terms = matchFilters.brand?.split(' ') || [];

    const data = await this.vehicleModel
      .find({
        $or: [
          ...terms.map((item) => ({
            brand: { $regex: new RegExp(item, 'i') },
          })),
          ...terms.map((item) => ({ name: { $regex: new RegExp(item, 'i') } })),
        ],
      })
      .limit(Number(filters.limit || 12))
      .skip(Number(filters.offset || 0))
      .sort(filters.order || '-createdAt');

    return data;
  }

  async countAll(filters: FilterVehicleDto): Promise<number> {
    delete filters.limit;
    delete filters.offset;
    delete filters.t;

    const terms = filters.brand?.split(' ') || [];

    const data = await this.vehicleModel.countDocuments({
      $or: [
        ...terms.map((item) => ({ brand: { $regex: new RegExp(item, 'i') } })),
        ...terms.map((item) => ({ name: { $regex: new RegExp(item, 'i') } })),
      ],
    });
    return data;
  }

  async findById(id: string): Promise<VehicleDto | null> {
    const data = await this.vehicleModel.findOne({ _id: id }).lean();
    return data as VehicleDto | null;
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.vehicleModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}
