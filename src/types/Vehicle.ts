export enum VehicleType {
    Car = 0,
    Van = 1,
    Motorbike = 2
}

export interface Vehicle {
    id: string;
    licensePlate: string;
    vehicleType: VehicleType;
    entryTime: string;
    hourlyRate: number;
}