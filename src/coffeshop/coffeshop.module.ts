import { Module } from '@nestjs/common';
import { CoffeshopService } from './coffeshop.service';
import { CoffeshopController } from './coffeshop.controller';
import { CoffeshopSchema } from './schemas/coffeshop.schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Coffeshop } from './schemas/coffeshop.schemas';
import { RolesGuard } from '../auth/roles.guard';
import { APP_GUARD } from '@nestjs/core';


@Module({
  imports: [MongooseModule.forFeature([{ name: Coffeshop.name, schema: CoffeshopSchema }])],
  controllers: [CoffeshopController],
  providers: [CoffeshopService, {
    provide: APP_GUARD,
    useClass: RolesGuard,
  },],
})
export class CoffeshopModule {}
