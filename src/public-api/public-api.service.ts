import { Injectable } from '@nestjs/common';
import { ImportClickDto } from './dto/import-click.dto';
import { ResponseCrmService } from 'src/response-crm/response-crm.service';


type ImportClickServiceType = {
  SiteID: string
  IpAddress: string
  RequestUri: string
  PageType: string
  AffiliateID?: string
}

@Injectable()
export class PublicApiService {

  constructor() { }


  importClick(data: ImportClickServiceType) {

    return 'This action adds a new publicApi';
  }

}
