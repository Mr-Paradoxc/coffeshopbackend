import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Coffeshop, CoffeshopSchema } from "src/coffeshop/schemas/coffeshop.schemas";
import { Types } from 'mongoose';

@Schema()
export class CartItems {
  @Prop({ type: Types.ObjectId, ref: 'Coffeshop', required: true })
  product: Coffeshop | Types.ObjectId;


  @Prop({ required: true })
  quantity: number;
  
  @Prop({ type: Map, of: String })
  extras: Record<string, string>
  
  
}

export const CartItemsSchema = SchemaFactory.createForClass(CartItems);
