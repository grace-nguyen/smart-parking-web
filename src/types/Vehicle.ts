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