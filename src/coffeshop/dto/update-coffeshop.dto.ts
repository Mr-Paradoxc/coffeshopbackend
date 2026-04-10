import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateCoffeshopDto } from './create-coffeshop.dto';
import { IsString, IsNumber, IsNotEmpty, MinLength } from 'class-validator';
import { Type } from 'class-transformer';


export class UpdateCoffeshopDto extends PartialType(OmitType(CreateCoffeshopDto, ['sellerId'] as const)){
  
 
  
  @IsString()
  @MinLength(3)
  name?: string;
  
  @IsString()
  description?: string;
  
  @IsNumber()
  @IsNotEmpty()
  price?: number;
  
  @IsNumber()
  @Type(() => Number)
  stockCount?: number;
  
  @IsString()
  image?: string;
  
  
  
}
