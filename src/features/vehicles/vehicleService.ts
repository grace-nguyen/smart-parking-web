import { Vehicle } from "@/features/vehicles/type";
import api from "../../lib/api";


export const vehicleService = {
    getAllVehicles: async (): Promise<Vehicle[]> => {
        const response = await api.get<Vehicle[]>('/parking');
        return response.data;
    },

    checkoutVehicle: async (licensePlate: string): Promise<{ message: string; fee: number }> => {
        const response = await api.delete(`/parking/${licensePlate}`);
        return response.data;
    },

    addVehicle: async (vehicleData: { licensePate: string; vehicleType: number; hourlyRate: number }): Promise<Vehicle> => {
        const response = await api.post<Vehicle>('/parking', vehicleData);
        return response.data;
    }

}