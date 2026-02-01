import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { ResponseCrmException } from './response-crm.exception';
import { AddClickDataType, AddCustomerDataType, AddOrderDataType, CompleteOrderDataType, PostCallConfigurationType } from './dto/response-crm.service.dto';
import * as crypto from 'crypto';
import { v4 as uuidV4 } from 'uuid'

@Injectable()
export class ResponseCrmService {

    private axiosInstance: AxiosInstance;

    constructor(private configService: ConfigService) {

        this.axiosInstance = axios.create({
            baseURL: 'https://openapi.responsecrm.com/api/v2/open',
            headers: {
                Authorization: `ApiKey ${this.configService.get('RESPONSE_CRM_API_KEY')}`
            }
        })
    }


    private generateIdempotencyKey(userIdentifier: string, requestType: string): string {

        const input = {
            userIdentifier,
            requestType,
            testingKey: uuidV4()
        }

        const sortedInput = Object.keys(input).sort().reduce((acc, key) => {
            acc[key] = input[key];
            return acc;
        }, {} as Record<string, any>);

        const raw = JSON.stringify(sortedInput);

        // SHA-256 hash → base64url (URL-safe Base64) → trim to 48 chars
        const hash = crypto.createHash('sha256').update(raw).digest('base64url'); // Node 16+

        return hash.slice(0, 48); // truncate to 48 characters

    }

    private handleError(error: any) {
        if (axios.isAxiosError(error)) {
            const message = error.response?.data?.message || error.message
            throw new ResponseCrmException(message)
        }

        if (error instanceof ResponseCrmException) {
            throw error
        }
    }

    async authenticate() {

        return this.axiosInstance.get('/test-auth').then(res => {
            return res.data
        })
            .catch(err => {
                return err.response
            })

    }

    async addClick(
        data: AddClickDataType,
        configuration: PostCallConfigurationType
    ) {


        try {


            const response = (await this.axiosInstance.post('/clicks', data, {
                headers: {
                    "Idempotency-Key": this.generateIdempotencyKey(configuration.UserIdentifier, 'click')
                }
            })).data

            if (response.Status == 0)
                return response
            else {
                throw new ResponseCrmException('Request Failed')
            }

        } catch (err) {
            console.log(err)
            this.handleError(err)
        }

    }

    async addCustomer(
        data: AddCustomerDataType,
        configuration: PostCallConfigurationType
    ) {



        try {

            const response = (await this.axiosInstance.post('/customers', data, {
                headers: {
                    "Idempotency-Key": this.generateIdempotencyKey(configuration.UserIdentifier, 'customer')
                }
            })).data

            console.log(response)


            if (response.Status == 0)
                return response
            else {
                throw new ResponseCrmException('Request Failed')
            }

        } catch (err) {
            this.handleError(err)
        }

    }

    async addOrder(
        data: AddOrderDataType,
        configuration: PostCallConfigurationType
    ) {



        try {

            const response = (await this.axiosInstance.post('/orders', data, {
                headers: {
                    "Idempotency-Key": this.generateIdempotencyKey(configuration.UserIdentifier, 'order')
                }
            })).data


            if (response.Status == 0)
                return response
            else {
                throw new ResponseCrmException('Request Failed')
            }

        } catch (err) {
            this.handleError(err)
        }


    }

    async completeOrder(
        data: CompleteOrderDataType
    ) {


        try {

            const response = (await this.axiosInstance.post('/clicks', data)).data

            if (response.Status == 0)
                return response
            else {
                throw new ResponseCrmException('Request Failed')
            }

        } catch (err) {
            this.handleError(err)
        }

    }
}
