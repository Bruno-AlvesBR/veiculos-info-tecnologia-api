export interface FilterVehicleDto {
  name: string;
  brand: string;
  limit?: number;
  offset?: number;
  t?: string;
  order?: string;
}
