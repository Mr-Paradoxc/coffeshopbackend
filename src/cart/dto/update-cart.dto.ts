import { PartialType } from '@nestjs/mapped-types';
import { CreateCartDto } from './create-cart.dto';
import { ExampleCartItemsDto } from './example-cartItems.dto';

export class UpdateCartDto extends PartialType(CreateCartDto) {
  
  items?: ExampleCartItemsDto[] | undefined;
  
  
  

}
