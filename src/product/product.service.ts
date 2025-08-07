import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from '../typeorm/entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async createProduct(dto: CreateProductDto) {
    await this.create(dto);

    return { message: 'created product' };
  }

  async findProducts() {
    const products = await this.findAll();

    return { message: 'all products', data: products };
  }

  async findProduct(id: number) {
    const product = await this.findOne(id);

    if (!product) throw new NotFoundException('product not found');

    return { message: 'product', data: product };
  }

  async updateProduct(id: number, dto: UpdateProductDto) {
    const product = await this.exist({ id });

    if (!product) throw new NotFoundException('Product not found');

    await this.update(id, dto);

    return { message: 'product updated' };
  }

  create(dto: CreateProductDto) {
    const product = this.productRepo.create(dto);
    return this.productRepo.save(product);
  }

  findAll() {
    return this.productRepo.find({
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        image: true,
        createdAt: true,
      },
    });
  }

  async findOne(id: number): Promise<Product | null> {
    const product = await this.productRepo.findOne({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        image: true,
        createdAt: true,
      },
    });
    return product;
  }

  async update(id: number, dto: UpdateProductDto) {
    return this.productRepo.update({ id }, dto);
  }

  async exist(filter: Partial<Product>) {
    return this.productRepo.exists({ where: filter });
  }
}
