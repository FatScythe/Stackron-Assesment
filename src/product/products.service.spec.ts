import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from '../typeorm/entities/product.entity';
import { ProductService } from './product.service';
import { ProductModule } from './product.module';

describe('ProductsService', () => {
  let service: ProductService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          dropSchema: true,
          entities: [Product],
          synchronize: true,
        }),
        ProductModule,
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
  });

  it('should create a product', async () => {
    const product = await service.create({
      name: 'Test Product',
      price: 99.99,
      description: 'A test product',
      image: 'test.png',
    });

    expect(product).toHaveProperty('id');
    expect(product.name).toBe('Test Product');
  });

  it('should list products', async () => {
    const products = await service.findAll();
    expect(products.length).toBeGreaterThan(0);
  });
});
