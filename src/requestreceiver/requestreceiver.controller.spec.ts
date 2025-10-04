import { Test, TestingModule } from '@nestjs/testing';
import { RequestReceiverController } from './requestreceiver.controller';

describe('RequestreceiverController', () => {
  let controller: RequestReceiverController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestReceiverController],
    }).compile();

    controller = module.get<RequestReceiverController>(RequestReceiverController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
