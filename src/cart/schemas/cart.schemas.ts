import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { CartItems,CartItemsSchema } from './cartItems.schemas';

import { Document } from 'mongoose';

@Schema()
export class Cart {
  
  @Prop({ required: true })
  userId: string;
  
  @Prop({ type: [CartItemsSchema], default: [] })
  items: CartItems[];
  
  @Prop()
  totalPrice: number;
}

export type CartDocument = Cart & Document;
export const CartSchema = SchemaFactory.createForClass(Cart);