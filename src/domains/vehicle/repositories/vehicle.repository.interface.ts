import { VehicleEntity } from '../domain/entities/vehicle.entity.js';
import { FilterVehicleDto } from '../dto/filter-vehicle.dto.js';
import { VehicleDto } from '../dto/vehicle.dto.js';

export interface IVehicleRepository {
  create(entity: VehicleEntity): Promise<VehicleDto>;
  findAll(filters: FilterVehicleDto): Promise<Array<VehicleDto> | null>;
  findById(id: string): Promise<VehicleDto | null>;
  deleteById(id: string): Promise<boolean>;
}
