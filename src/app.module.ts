import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { CoffeshopModule } from './coffeshop/coffeshop.module';
import { CartModule } from './cart/cart.module';



@Module({
  imports: [AuthModule, UserModule, ConfigModule.forRoot(), MongooseModule.forRoot(process.env.MONGODB_URI || 'no connection'), CoffeshopModule, CartModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
