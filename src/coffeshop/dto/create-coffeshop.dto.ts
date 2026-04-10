import { IsNotEmpty, IsString, IsNumber, MinLength } from 'class-validator';
import { Type } from 'class-transformer';


export class CreateCoffeshopDto {
  
  
  sellerId: string;
 
  
  @IsString()
  @MinLength(3)
  name: string;
  
  @IsString()
  description: string;
  
  @IsNumber()
  @IsNotEmpty()
  price: number;
  
  @IsNumber()
  @Type(() => Number)
  stockCount: number;
  
  @IsString()
  image?: string;
}
