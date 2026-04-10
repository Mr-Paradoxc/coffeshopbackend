import { Controller, Post, Body, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './auth.guard';
import { UseGuards } from '@nestjs/common';
import { Request } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { ROLES_KEY } from './roles.decorator';



@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly userService: UserService) {
    this.authService = authService;
  }
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const jwtregistertoken = await this.authService.registerUser(registerDto);
    return jwtregistertoken;
  }
  
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const jwtlogintoken = await this.authService.loginUser(loginDto);
    return jwtlogintoken;
  }
  
  
  
  @UseGuards(AuthGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    const user = req.user.sub;
    const userProfile = await this.userService.getUserById(user);
    if (!userProfile) {
      return ('user not found');
    }
    return {
      fname: userProfile.fname,
      lname: userProfile.lname,
      email: userProfile.email,
      role: userProfile.role,
    };
  }
}
