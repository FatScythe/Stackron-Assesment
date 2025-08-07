import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DB_NAME } from './typeorm.constant';
import { configuration } from '../config/configuration';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Product } from './entities/product.entity';
import { CartItem } from './entities/cart-item.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: DB_NAME,
        entities: [Product, CartItem],
        synchronize: configuration().NODE_ENV === 'development',
      }),
    }),
  ],
})
export class TypeORMModule {}
