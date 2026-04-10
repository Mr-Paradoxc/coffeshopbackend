import { ExampleCartItemsDto } from './example-cartItems.dto';
import { IsNumber, IsString } from 'class-validator';

export class CreateCartDto {
  
  @IsString()
  userId: string;
  
  items: ExampleCartItemsDto[];
  
  @IsNumber()
  totalPrice: number;
}
