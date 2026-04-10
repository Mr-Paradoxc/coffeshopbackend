import { Test, TestingModule } from '@nestjs/testing';
import { CoffeshopController } from './coffeshop.controller';
import { CoffeshopService } from './coffeshop.service';

describe('CoffeshopController', () => {
  let controller: CoffeshopController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoffeshopController],
      providers: [CoffeshopService],
    }).compile();

    controller = module.get<CoffeshopController>(CoffeshopController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
