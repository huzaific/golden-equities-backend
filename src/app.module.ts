import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ResponseCrmService } from './response-crm/response-crm.service';
import { PublicApiModule } from './public-api/public-api.module';
import { ApiKeysModule } from './api-keys/api-keys.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }),
  TypeOrmModule.forRoot({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    autoLoadEntities:true,
    synchronize: true,
    logging:true,
    logger:'advanced-console'
  }),
    PublicApiModule,
    ApiKeysModule,
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService, ResponseCrmService],
})
export class AppModule { }
