import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema()
export class Coffeshop {
  @Prop({ required: true })
  sellerId: string;
  
  @Prop({ required: true })
  name: string;

  @Prop({})
  description: string;

  @Prop({ required: true })
  price: number;
  
  @Prop({ required: true })
  stockCount: number;
  

  @Prop({ required: true })
  image: string;
}

export type CoffeshopDocument = HydratedDocument<Coffeshop>;
export const CoffeshopSchema = SchemaFactory.createForClass(Coffeshop);
