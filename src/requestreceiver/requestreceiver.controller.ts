import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {RequestReceiverService} from './requestreceiver.service';
import {GeoProcessRequestDto, GeoProcessResponseDto} from './dto/geo-objects';


// controller for the only endpoint /geo/process
@Controller('geo')
export class RequestReceiverController {
  constructor(private readonly requestReceiverService: RequestReceiverService) {}

  @Post('process')
  @HttpCode(HttpStatus.OK)
  async processCoordinates(
    @Body() requestDto: GeoProcessRequestDto,
  ): Promise<GeoProcessResponseDto> {
    return this.requestReceiverService.processCoordinates(requestDto);
  }
}

