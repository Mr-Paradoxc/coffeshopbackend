
import { IsString, IsEmail, MinLength , IsNotEmpty} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  fname: string;
  
  @IsString()
  @IsNotEmpty()
  lname: string;
  
  @IsEmail()
  @IsNotEmpty()
  email: string;
  
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;
  

}