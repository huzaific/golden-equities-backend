// api-key.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ApiKeysService } from './api-keys.service';


@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(private apiKeyService: ApiKeysService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request: Request = context.switchToHttp().getRequest();
        const apiKey = request.headers['authorization'] as string;

        console.log(request.headers)

        if (!apiKey) {
            throw new UnauthorizedException('API key missing');
        }

        const isValid = await this.apiKeyService.validateApiKey(apiKey);
        if (!isValid) {
            throw new UnauthorizedException('Invalid API key');
        }

        return true;
    }
}
