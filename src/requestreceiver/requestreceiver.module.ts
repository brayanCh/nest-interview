import { Module } from '@nestjs/common';
import { RequestReceiverController } from './requestreceiver.controller';
import { RequestReceiverService } from './requestreceiver.service';
import {HttpModule} from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [RequestReceiverController],
  providers: [RequestReceiverService]
})
export class RequestreceiverModule {}
