import { Module } from '@nestjs/common';
import { PublicApiService } from './public-api.service';
import { PublicApiController } from './public-api.controller';
import { ApiKeyGuard } from 'src/api-keys/api-keys.guard';
import { ApiKeysModule } from 'src/api-keys/api-keys.module';
import { ResponseCrmService } from 'src/response-crm/response-crm.service';

@Module({
  imports:[ApiKeysModule],
  controllers: [PublicApiController],
  providers: [PublicApiService , ResponseCrmService],
})
export class PublicApiModule {}
