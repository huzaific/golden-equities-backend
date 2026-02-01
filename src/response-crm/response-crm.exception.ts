import { HttpException, HttpStatus } from "@nestjs/common";


export class ResponseCrmException extends HttpException {
    constructor(message: string, statusCode: HttpStatus = HttpStatus.BAD_GATEWAY) {
        super(
            {
                statusCode,
                error: 'ResponseCrmApiException',
                message,
            },
            statusCode,
        );
    }
}