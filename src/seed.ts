import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ProductService } from './product/product.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const productService = app.get(ProductService);

  await productService.create({
    name: 'Sample Product A',
    price: 100.0,
    description: 'This is product A',
    image: 'a.png',
  });

  await productService.create({
    name: 'Sample Product B',
    price: 200.0,
    description: 'This is product B',
    image: 'b.png',
  });

  console.log('****** DATA  HAS BEEN ADDED ****');

  await app.close();
}

bootstrap();
