export enum VehicleType {
    Car = 0,
    Van = 1,
    Motorbike = 2
}

export interface Vehicle {
    licensePlate: string;
    vehicleType: string;
    entryTime: string;
    hourlyRate: number;
}

export interface VehicleFormData {
    licensePlate: string;
    vehicleType: number;
    hourlyRate: number;
}


export const VEHICLE_REVENUE_RATES: Record<VehicleType, number> = {
    [VehicleType.Car] : 10,
    [VehicleType.Van]: 15,
    [VehicleType.Motorbike]: 5
}
