import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/userschema';
import { RegisterDto } from '../auth/dto/register.dto';
import { HttpException, HttpStatus } from '@nestjs/common';



@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {
    
  }
  async createUser(registerDto: RegisterDto) {
    
    try{
    return await this.userModel.create({
      fname: registerDto.fname,
      lname: registerDto.lname,
      email: registerDto.email,
      password: registerDto.password,
    })
    } catch (error: unknown) {
      console.error(error);
      const e = error as {code?: number}
      
      const DUPLICATE_KEY_CODE_EMAIL = 11000;
      
      if(e.code === DUPLICATE_KEY_CODE_EMAIL) {
        throw new HttpException('Email already exists', HttpStatus.CONFLICT);
      }
      
      throw error;
    }
  }
  async getUserByEmail(email: string) {
    try {
      const user = await this.userModel.findOne({ email });
      return user;
    } catch (error) {
      throw error;
    }
  }
  
  async getUserById(userId: string) {
    try {
      const user = await this.userModel.findById(userId);
      return user;
    } catch (error) {
      throw error;
    }
  }
  
}
