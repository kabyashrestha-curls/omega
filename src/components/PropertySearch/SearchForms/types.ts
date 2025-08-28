export interface CommonFormData {
    location: string;
    minBudget: string;
    maxBudget: string;
    size: string;
    sizeUnit: 'sqft' | 'acres';
    purpose: 'buy' | 'rent' | 'lease';
    preferredArea?: string[];
    nearbyLocations?: {
        schools: boolean;
        hospitals: boolean;
        shopping: boolean;
        restaurants: boolean;
        parks: boolean;
        transportation: boolean;
    };
    facing?: 'north' | 'south' | 'east' | 'west' | 'northeast' | 'northwest' | 'southeast' | 'southwest';
    possessionStatus?: 'ready-to-move' | 'under-construction' | 'pre-launch';
}

export interface ResidentialFormData extends CommonFormData {
    propertyType: 'apartment' | 'villa' | 'house' | 'flat' | 'studio' | 'penthouse' | 'duplex';
    bedrooms: string;
    bathrooms: string;
    furnishing: 'furnished' | 'semi-furnished' | 'unfurnished';
    floorLevel?: string;
    totalFloors?: string;
    ageOfProperty?: string;
    amenities?: {
        parking: boolean;
        balcony: boolean;
        lift: boolean;
        garden: boolean;
        gym: boolean;
        pool: boolean;
        security: boolean;
        powerBackup: boolean;
        clubhouse: boolean;
        playground: boolean;
        gasPipeline: boolean;
        waterSupply: boolean;
    };
    interiorFeatures?: {
        modularKitchen: boolean;
        airConditioning: boolean;
        wardrobe: boolean;
        hardwoodFloors: boolean;
        marbleFloors: boolean;
        homeAutomation: boolean;
    };
}

export interface OfficeFormData extends CommonFormData {
    officeType: 'coworking' | 'commercial-building' | 'shop' | 'showroom' | 'warehouse' | 'industrial' | 'retail';
    carpetArea: string;
    parkingSlots: string;
    facilities?: {
        powerBackup: boolean;
        lift: boolean;
        security: boolean;
        internetReady: boolean;
        cafeteria: boolean;
        conferenceRoom: boolean;
        reception: boolean;
        allTimeAccess: boolean;
        fireSafety: boolean;
        hvac: boolean;
    };
    commercialFeatures?: {
        mainRoadFacing: boolean;
        cornerProperty: boolean;
        signageVisibility: boolean;
        loadingDock: boolean;
        goodsLift: boolean;
        highCeilings: boolean;
    };
    leaseTerms?: 'short-term' | 'long-term' | 'buy-option';
    buildingGrade?: 'A' | 'B' | 'C';
    occupancyCertificate?: boolean;
    floorPlanType?: 'open' | 'cabins' | 'mixed';
}

export interface LandFormData extends CommonFormData {
    plotType: 'residential' | 'commercial' | 'agricultural' | 'industrial';
    roadAccess: 'main-road' | 'by-lane' | 'private-road';
    landUsePermission: 'residential' | 'commercial' | 'mixed' | 'agricultural' | 'industrial';
    plotFeatures?: {
        cornerPlot: boolean;
        gatedCommunity: boolean;
        boundaryWall: boolean;
        waterConnection: boolean;
        electricity: boolean;
        sewage: boolean;
    };
    approvals?: {
        buildingPlan: boolean;
        conversionOrder: boolean;
        nocCertificate: boolean;
        taxReceipts: boolean;
    };
    development?: {
        developedLand: boolean;
        readyForConstruction: boolean;
        soilTested: boolean;
        roadDeveloped: boolean;
    };
    dimensions?: {
        length: string;
        width: string;
        regularShape: boolean;
    };
    nearbyInfrastructure?: {
        schools: boolean;
        market: boolean;
        highways: boolean;
        transport: boolean;
        hospital: boolean;
        developed: boolean;
    };
}
