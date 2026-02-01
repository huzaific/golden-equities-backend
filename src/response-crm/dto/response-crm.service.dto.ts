
export type PostCallConfigurationType = {
    UserIdentifier: string
}

export type AddClickDataType = {
    SiteID: number
    IpAddress: string
    RequestUri: string
    PageType: string
    AffiliateID?: string
}

export type AddCustomerDataType = {
    SiteID: number
    FirstName: string
    LastName: string
    Email: string
    Phone: string
    Address1: string
    Address2: string
    City: string
    State: string
    CountryISO: string
    ZipCode: string
    IpAddress: string
    AffiliateID?: string
    SubAffiliateID?: string
    SessionId?: string
}


export type AddOrderDataType = {
    CustomerID: string
    OrderID?: string
    IpAddress: string
    BillingAddress: {
        FirstName: string
        LastName: string
        Address1: string
        Address2: string
        City: string
        State: string
        CountryISO: string
        ZipCode: string
    }

    PaymentInformation: {
        ExpMonth: string
        ExpYear: string
        CCNumber: string
        NameOnCard: string
        CVV: string

        ThreeDS?: {
            XID?: string
            CAVV?: string
            ECI?: string
            Status?: string
            Version?: string
        }

        ThreeDSRecurring?: {
            XID?: string
            CAVV?: string
            ECI?: string
            Status?: string
            Version?: string
        }

    }



    Products: {
        ProductID: string
        Quantity?: number
        Amount?: number
        ShipAmount?: number
    }[]
}

export type CompleteOrderDataType = {
    OrderId: string
}
