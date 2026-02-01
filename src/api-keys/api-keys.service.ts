import { Injectable } from '@nestjs/common';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import { UpdateApiKeyDto } from './dto/update-api-key.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiKey } from './entities/api-key.entity';
import { Repository } from 'typeorm';
import { createHash, randomBytes } from 'crypto';

@Injectable()
export class ApiKeysService {

  constructor(
    @InjectRepository(ApiKey)
    private readonly apiKeysRepository: Repository<ApiKey>
  ) { }

  async create(createApiKeyDto: CreateApiKeyDto) {


    const publicKey = randomBytes(32).toString('hex');
    const hashedKey = createHash('sha256').update(publicKey).digest('hex');

    const instance = this.apiKeysRepository.create({
      value: publicKey,
      hashedValue: hashedKey,
      descriptor: createApiKeyDto.descriptor
    })

    await this.apiKeysRepository.save(instance)

    return {
      message: 'API Key created',
      data: {
        publicKey
      }
    }
  }

  async findAll() {

    const foundApiKeys = await this.apiKeysRepository.find()
    return foundApiKeys
  }

  async validateApiKey(publicKey: string): Promise<Boolean> {

    const hashedValue = createHash('sha256').update(publicKey).digest('hex');
    const keyEntity = await this.apiKeysRepository.findOne({ where: { hashedValue } });
    return !!keyEntity;
  }


}
