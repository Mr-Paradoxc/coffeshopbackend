import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CoffeshopService } from './coffeshop.service';
import { CreateCoffeshopDto } from './dto/create-coffeshop.dto';
import { UpdateCoffeshopDto } from './dto/update-coffeshop.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { UseGuards } from '@nestjs/common';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/user/User.types.enums';
import { Roles } from 'src/auth/roles.decorator';
import { Request } from '@nestjs/common';


@Controller('coffeshops')
export class CoffeshopController {
  constructor(private readonly coffeshopService: CoffeshopService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  create(@Body() createCoffeshopDto: CreateCoffeshopDto, @Request() req: any) {
    const sellerId = req.user.sub;
    console.log(sellerId);
    return this.coffeshopService.create({...createCoffeshopDto, sellerId: sellerId });
  }

  
  @Get('everything')
  findAll() {
    return this.coffeshopService.findAll();
  }

  
  @Get(':id')
  @UseGuards(AuthGuard)
  findOne(@Param('id') id: string) {
    return this.coffeshopService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  update(@Param('id') id: string, @Body() updateCoffeshopDto: UpdateCoffeshopDto, @Request() req: any) {
    const whosId = req.user.sub;
    console.log(whosId);
    return this.coffeshopService.update(id,updateCoffeshopDto , whosId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.coffeshopService.remove(id);
  }
}
