import { Test, TestingModule } from '@nestjs/testing';
import { CoffeshopService } from './coffeshop.service';

describe('CoffeshopService', () => {
  let service: CoffeshopService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CoffeshopService],
    }).compile();

    service = module.get<CoffeshopService>(CoffeshopService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
