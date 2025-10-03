import { Test, TestingModule } from '@nestjs/testing';
import { RequestreceiverController } from './requestreceiver.controller';

describe('RequestreceiverController', () => {
  let controller: RequestreceiverController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestreceiverController],
    }).compile();

    controller = module.get<RequestreceiverController>(RequestreceiverController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
