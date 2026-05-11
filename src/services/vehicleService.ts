import { Vehicle } from "@/types/Vehicle";
import api from "./api";


export const vehicleService = {
    getAllVehicles: async (): Promise<Vehicle[]> => {
        const response = await api.get<Vehicle[]>('/parking');
        return response.data;
    }
}