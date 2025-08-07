import { Test, TestingModule } from '@nestjs/testing';
import { CartService } from './cart.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CartItem } from '../typeorm/entities/cart-item.entity';
import { ProductService } from '../product/product.service';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

describe('CartService', () => {
  let service: CartService;
  let cartRepo: Repository<CartItem>;
  let productService: ProductService;

  const mockCartRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  const mockProductService = {
    exist: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CartService,
        {
          provide: getRepositoryToken(CartItem),
          useValue: mockCartRepo,
        },
        {
          provide: ProductService,
          useValue: mockProductService,
        },
      ],
    }).compile();

    service = module.get<CartService>(CartService);
    cartRepo = module.get<Repository<CartItem>>(getRepositoryToken(CartItem));
    productService = module.get<ProductService>(ProductService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('addToCart', () => {
    const dto = {
      productId: 1,
      quantity: 2,
      userId: 'user-123',
    };

    it('should add item to cart if product exists', async () => {
      mockProductService.exist.mockResolvedValueOnce(true);
      mockCartRepo.create.mockReturnValueOnce({ ...dto, product: { id: 1 } });
      mockCartRepo.save.mockResolvedValueOnce({ id: 1, ...dto });

      const result = await service.addToCart(dto);

      expect(mockProductService.exist).toHaveBeenCalledWith({ id: 1 });
      expect(mockCartRepo.create).toHaveBeenCalled();
      expect(mockCartRepo.save).toHaveBeenCalled();
      expect(result).toEqual({ message: 'added item to cart' });
    });

    it('should throw NotFoundException if product does not exist', async () => {
      mockProductService.exist.mockResolvedValueOnce(false);

      await expect(service.addToCart(dto)).rejects.toThrow(NotFoundException);
      expect(mockCartRepo.create).not.toHaveBeenCalled();
    });
  });

  describe('findCartItems', () => {
    it('should return all cart items for a user', async () => {
      const userId = 'user-123';
      const mockItems = [{ id: 1, userId, product: { id: 1 } }];
      mockCartRepo.find.mockResolvedValueOnce(mockItems);

      const result = await service.findCartItems(userId);

      expect(mockCartRepo.find).toHaveBeenCalledWith({
        where: { userId },
        relations: ['product'],
        order: { createdAt: 'DESC' },
      });

      expect(result).toEqual({
        message: 'all cart items',
        data: mockItems,
      });
    });
  });
});
