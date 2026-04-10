import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserSchema } from './schemas/userschema';
import { User } from './schemas/userschema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
