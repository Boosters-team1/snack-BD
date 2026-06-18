import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { buildThrottlerModuleOptions } from './common/throttle/throttle.constants';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { InviteModule } from './invite/invite.module';
import { ProductsModule } from './products/products.module';
import { SuperAdminModule } from './super-admin/super-admin.module';
import { UsersModule } from './users/users.module';
import { BudgetsModule } from './budgets/budgets.module';
import { PaymentsModule } from './payments/payments.module';
import { CategoriesModule } from './categories/categories.module';
import { FavoritesModule } from './favorites/favorites.module';
import { BoardModule } from './board/board.module';
import { FaqModule } from './faq/faq.module';

@Module({
  imports: [
    ThrottlerModule.forRoot(buildThrottlerModuleOptions()),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProductsModule,
    CartModule,
    FavoritesModule,
    OrdersModule,
    PaymentsModule,
    SuperAdminModule,
    CategoriesModule,
    InviteModule,
    BudgetsModule,
    BoardModule,
    FaqModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
