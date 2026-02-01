import { Controller, Get, Post, Body, Patch, Param, Delete, Req, Res, UseGuards } from '@nestjs/common';
import { PublicApiService } from './public-api.service';
import { ImportClickDto } from './dto/import-click.dto';
import { Request, Response } from 'express';
import { ResponseCrmService } from 'src/response-crm/response-crm.service';
import { v4 as uuid } from 'uuid'
import { ImportLeadDto } from './dto/import-lead.dto';
import { ImportOrderDto } from './dto/import-order.dto';
import { ApiKeyGuard } from 'src/api-keys/api-keys.guard';

@Controller('api-v1')
export class PublicApiController {
  constructor(
    private readonly publicApiService: PublicApiService,
    private readonly responseCrmService: ResponseCrmService
  ) { }

  @Post('import-click')
  @UseGuards(ApiKeyGuard)
  async importClick(
    @Body() body: ImportClickDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {

    const ip = req.ip
    const url = req.originalUrl


    const crmResponse = await this.responseCrmService.addClick({
      SiteID: body.SiteID,
      PageType: body.PageType,
      AffiliateID: body.AffiliateID,
      IpAddress: ip,
      RequestUri: url
    }, {
      UserIdentifier: body.UserSession
    })

    // const maxAgeOfFourHours = 4 * 60 * 60 * 1000
    // res.cookie('user-session', generatedIdempotencyKey, {
    //   httpOnly: true,
    //   maxAge: maxAgeOfFourHours
    // })

    return {
      message: 'success',
      status: 'success',
      data: {
        UserSession: body.UserSession,
        CrmSessionID: crmResponse.Result?.SessionID

      }
    }


  }

  @Post('import-lead')
  @UseGuards(ApiKeyGuard)
  async importLead(
    @Body() body: ImportLeadDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {

    const ip = req.ip

    const crmResponse = await this.responseCrmService.addCustomer({
      ...body,
      IpAddress: ip,
      SessionId: body.CrmSessionID

    }, {
      UserIdentifier: body.UserSession
    })

    return {
      message: 'success',
      status: 'success',
      data: {
        UserSession: body.UserSession,
        CrmCustomerID: crmResponse.CustomerID
      }
    }

  }

  @Post('import-order')
  @UseGuards(ApiKeyGuard)
  async importOrder(
    @Body() body: ImportOrderDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {

    const ip = req.ip

    const crmResponse = await this.responseCrmService.addOrder({
      CustomerID: body.CrmCustomerID,
      IpAddress: ip,
      BillingAddress: {
        FirstName: body.FirstName,
        LastName: body.LastName,
        Address1: body.Address1,
        Address2: body.Address2,
        CountryISO: body.CountryISO,
        City: body.City,
        State: body.State,
        ZipCode: body.ZipCode
      },
      PaymentInformation: {
        ExpMonth: body.ExpMonth,
        ExpYear: body.ExpYear,
        CCNumber: body.CCNumber,
        NameOnCard: `${body.FirstName} ${body.LastName}`,
        CVV: body.CVV
      },
      Products: body.Products

    }, {
      UserIdentifier: body.UserSession
    })

    return {
      message: 'success',
      status: 'success',
      data: {
        UserSession: body.UserSession,
        CrmOrderId: crmResponse.OrderID
      }
    }

  }








}
