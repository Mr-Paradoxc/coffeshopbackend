import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { Cart, CartSchema } from './schemas/cart.schemas'; // Adjust path if needed

@Module({
  imports: [
    // This line tells Nest to create the "CartModel" provider
    MongooseModule.forFeature([{ name: Cart.name, schema: CartSchema }])
  ],
  controllers: [CartController],
  providers: [CartService],
  exports: [CartService], // Optional: Export if other modules need to use CartService
})
export class CartModule {}