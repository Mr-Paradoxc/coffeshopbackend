import { Injectable } from '@nestjs/common';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Cart } from './schemas/cart.schemas';
import { Model } from 'mongoose';
// import { AddItemDto } from './dto/add-item.dto';
import { CartItems } from './schemas/cartItems.schemas';

// import { DeleteResult } from 'mongodb';

@Injectable()
export class CartService {
  constructor(@InjectModel(Cart.name) private readonly cartModel: Model<Cart>) {}

  async create(createCartDto: CreateCartDto): Promise<Cart> {
    const newCart = new this.cartModel(createCartDto);
    return await newCart.save();
  }

  
  // src/cart/cart.service.ts

  
  async addItem(createCartDto: CreateCartDto): Promise<Cart> {
    const { userId, items } = createCartDto;
  
    // Map items to ensure product is an ID
    const sanitizedItems = items.map(item => ({
      ...item,
      product: typeof item.product === 'object' ? (item.product as any)._id : item.product
    }));

    // 1. Check if a cart already exists for this user
    let cart = await this.cartModel.findOne({ userId });
  
    if (cart) {
      // 2. If cart exists, add the new items to the existing array
      cart.items.push(...sanitizedItems as unknown as CartItems[]);
      
      cart.totalPrice += createCartDto.totalPrice; 
      
      return await cart.save();
    } else {
      // 3. If no cart exists, create a brand new one
      const newCart = new this.cartModel({
        ...createCartDto,
        items: sanitizedItems
      });
      return await newCart.save();
    }
  }

  // src/cart/cart.service.ts
  
  
  async findAll(): Promise<Cart[]> {
    return await this.cartModel.find().populate('items.product').exec();
  }
  
  async findByUserId(userId: string): Promise<Cart | null> {
    // Query by the field 'userId' instead of '_id'
    return await this.cartModel.findOne({ userId: userId }) 
      .populate('items.product')
      .exec();
  }
  
  async update(userId: string, updateCartDto: UpdateCartDto): Promise<Cart | null> {
    if (updateCartDto.items) {
      updateCartDto.items = updateCartDto.items.map(item => ({
        ...item,
        product: typeof item.product === 'object' ? (item.product as any)._id : item.product
      })) as any;
    }

    const updatedCart = await this.cartModel
      .findOneAndUpdate({ userId }, updateCartDto, { new: true })
      .exec();
      
    return updatedCart;
  }
  
  
  
  async remove(userId: string): Promise<any> { 
    // Adding ': Promise<any>' or ': Promise<DeleteResult>' fixes the error
    return await this.cartModel.deleteOne({ userId }).exec();
  }
}