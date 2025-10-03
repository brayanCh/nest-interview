import { Test, TestingModule } from '@nestjs/testing';
import { RequestreceiverService } from './requestreceiver.service';

describe('RequestreceiverService', () => {
  let service: RequestreceiverService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestreceiverService],
    }).compile();

    service = module.get<RequestreceiverService>(RequestreceiverService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
