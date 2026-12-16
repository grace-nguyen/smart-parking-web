export enum VehicleType {
    Car = "Car",
    Van = "Van",
    Motorbike = "Motorbike"
}

export interface Vehicle {
    licensePlate: string;
    vehicleType: VehicleType;
    entryTime: string;
    hourlyRate: number;
}

export interface VehicleFormData {
    licensePlate: string;
    vehicleType: VehicleType;
}


export interface CheckInRequest {
    licensePlate: string;
    vehicleType: VehicleType;
}

export interface CheckoutReceipt {
    licensePlate: string;
    entryTime: string;
    exitTime: string;
    duration: string;
    totalFee: number;
    currency: string;
}
