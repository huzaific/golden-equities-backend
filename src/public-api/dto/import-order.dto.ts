

export class ImportOrderDto {
    UserSession: string
    CrmSessionID?: string
    CrmCustomerID: string
    FirstName: string
    LastName: string
    Address1: string
    Address2: string
    City: string
    State: string
    CountryISO: string
    ZipCode: string
    ExpMonth: string
    ExpYear: string
    CCNumber: string
    CVV: string
    ThreeDS?: {
        XID?: string
        CAVV?: string
        ECI?: string
        Status?: string
        Version?: string
    }
    Products: {
        ProductID: string
        Quantity?: number
    }[]
}
