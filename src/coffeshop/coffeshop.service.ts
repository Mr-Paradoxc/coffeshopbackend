import { Injectable } from '@nestjs/common';
import { CreateCoffeshopDto } from './dto/create-coffeshop.dto';
import { UpdateCoffeshopDto } from './dto/update-coffeshop.dto';
import { Coffeshop } from './schemas/coffeshop.schemas';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';


@Injectable()
export class CoffeshopService {
  constructor(@InjectModel(Coffeshop.name) private readonly coffeshopModel: Model<Coffeshop>) {}
  
  async create(createCoffeshopDto: CreateCoffeshopDto) {
    try {
      return await this.coffeshopModel.create({
        sellerId: createCoffeshopDto.sellerId,
        name: createCoffeshopDto.name,
        description: createCoffeshopDto.description,
        price: createCoffeshopDto.price,
        stockCount: createCoffeshopDto.stockCount,
        image: createCoffeshopDto.image,
      })
    } catch (error) {
      return {error};
    }
  }

  async findAll() {
    return await this.coffeshopModel.find({});
  }

  async findOne(id: string) {
    if (typeof id === 'object' && id !== null) {
      console.warn('CoffeshopService.findOne received an object instead of string ID:', id);
      const possibleId = (id as any)._id || (id as any).id;
      if (!possibleId) return null; // Prevents CastError by returning null if no ID found in object
      id = possibleId;
    }
    return await this.coffeshopModel.findOne({ _id: id });
  }

  async update(id: string, updateCoffeshopDto: UpdateCoffeshopDto, sellerId: string) {
    const coffe = await this.coffeshopModel.findOne({ _id: id });
    console.log("fromcoff ", coffe?.sellerId);
    console.log("sellerId ", sellerId);
    if (!coffe) {
      return { error: 'Coffeshop not found' };
    }
    if (coffe.sellerId.toString() !== sellerId) {
      return {
        error: 'You are not authorized to update this coffeshop',
        yourId: sellerId,
        coffeshopId: coffe.sellerId,
      };
    }
    return await this.coffeshopModel.findOneAndUpdate({ _id: id }, updateCoffeshopDto, { new: true });
  }

  remove(id: string) {
    return this.coffeshopModel.findByIdAndDelete(id);
  }
}
