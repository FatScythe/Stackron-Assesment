import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CartItem } from '../typeorm/entities/cart-item.entity';
import { Product } from '../typeorm/entities/product.entity';
import { Repository } from 'typeorm';
import { AddToCartDto } from './dto';
import { ProductService } from '../product/product.service';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartItemRepo: Repository<CartItem>,
    private readonly productService: ProductService,
  ) {}

  async addToCart(dto: AddToCartDto) {
    const product = await this.productService.exist({ id: dto.productId });

    if (!product) throw new NotFoundException('Product not found');

    await this.create(dto);

    return { message: 'added item to cart' };
  }

  async findCartItems(userId: string) {
    const cartItems = await this.findAll(userId);

    return { message: 'all cart items', data: cartItems };
  }

  async findAll(userId: string) {
    const items = await this.cartItemRepo.find({
      where: { userId },
      // relations: ['product'], // since we are loading it by default...
      order: { createdAt: 'DESC' },
    });

    return items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      userId: item.userId,
      product: {
        id: item.product.id,
        name: item.product.name,
        description: item.product.description,
        price: item.product.price,
        image: item.product.image,
        createdAt: item.product.createdAt,
      },
    }));
  }

  async create(dto: AddToCartDto) {
    const item = this.cartItemRepo.create({
      product: Object.assign(new Product(), { id: dto.productId }),
      quantity: dto.quantity,
      userId: dto.userId,
    });

    return this.cartItemRepo.save(item);
  }
}
