import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { VehicleRepository } from './repositories/vehicle.repository';
import type { VehicleEntity } from './domain/entities/vehicle.entity';
import type { FilterVehicleDto } from './dto/filter-vehicle.dto';

@Controller('vehicles')
export class VehicleController {
  constructor(private readonly vehicleRepository: VehicleRepository) {}

  @Post()
  create(@Body() dto: VehicleEntity) {
    return this.vehicleRepository.create(dto);
  }

  @Get()
  find(@Query() query: FilterVehicleDto) {
    return this.vehicleRepository.findAll(query);
  }

  @Get('/count')
  count(@Query() query: FilterVehicleDto) {
    return this.vehicleRepository.countAll(query);
  }

  @Get('/:id')
  findById(@Param('id') id: string) {
    return this.vehicleRepository.findById(id);
  }

  @Delete('/:id')
  deleteById(@Param('id') id: string) {
    return this.vehicleRepository.deleteById(id);
  }
}
