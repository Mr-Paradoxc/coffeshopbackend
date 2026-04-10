import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';


@Injectable()
export class AuthService {
  
  constructor(private readonly userService: UserService, private readonly jwtService: JwtService) {
    
  }

  
  async registerUser(registerDto: RegisterDto) {
    // console.log(registerDto);
    
    
    //logic for user register
  
    
    // 1V.check if user already exists
    // 2V. if not, then hash password
    const hashedPassword = await bcrypt.hash(registerDto.password, 8);
    
    // 3V.store user into db
    const user = await this.userService.createUser({ ...registerDto, password: hashedPassword });
 
    // return user;
    // 4.generate jwt token
    // 
    
    const payload = { sub: user._id, role: 'admin' };
    const token = await this.jwtService.signAsync(payload);
   
    return {"access_token": token };
    
    // 5. send jwt tokeen as responce
    

  }
  
  async loginUser(loginDto: LoginDto) {
    
    //login user 
    // 1.recive email and password
    // 2.match the email exists in the db or not
    // 3.match the password with the hashed password in the db
    // 4.return jwt token if credentials are valid
    
    
    const Cuser = await this.userService.getUserByEmail(loginDto.email);


    if (!Cuser || !(await bcrypt.compare(loginDto.password, Cuser.password))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    else {
      
        const payload = { sub: Cuser._id, role: Cuser.role };
      const token = await this.jwtService.signAsync(payload);
        return {"access_token": token };
      }
    

  }
  
  
  
  
}
