import {
  IsArray,
  IsNumber,
  ValidateNested,
  ArrayMinSize,
  Min,
  Max,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

// Class for the coordinates
// it doeas validation on the bounds of the latitude and longitude
export class CoordinatePointDto {
  @IsNumber()
  @Min(-90, { message: 'Latitude must be between -90 and 90' })
  @Max(90, { message: 'Latitude must be between -90 and 90' })
  lat: number;

  @IsNumber()
  @Min(-180, { message: 'Longitude must be between -180 and 180' })
  @Max(180, { message: 'Longitude must be between -180 and 180' })
  lng: number;
}

// class with the espected request body for the endpoint:
// POST /geo/process
export class GeoProcessRequestDto {
  @IsArray({ message: 'Points must be an array' })
  @ArrayMinSize(1, { message: 'Points array cannot be empty' })
  @ValidateNested({ each: true })
  @Type(() => CoordinatePointDto)
  @IsNotEmpty({ message: 'Points field is required' })
  points: CoordinatePointDto[];
}

export class CentroidDto {
  lat: number;
  lng: number;
}

export class BoundsDto {
  north: number;
  south: number;
  east: number;
  west: number;
}

export class GeoProcessResponseDto {
  centroid: CentroidDto;
  bounds: BoundsDto;
}
