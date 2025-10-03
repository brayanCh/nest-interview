import { Module } from '@nestjs/common';
import { RequestreceiverController } from './requestreceiver.controller';
import { RequestreceiverService } from './requestreceiver.service';

@Module({
  controllers: [RequestreceiverController],
  providers: [RequestreceiverService]
})
export class RequestreceiverModule {}
