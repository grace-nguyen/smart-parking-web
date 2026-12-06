import api from "@/lib/api"
import type { ApiResponse } from "@/types/api"
import type { 
    Vehicle,
    CheckInRequest,
    CheckoutReceipt
} from './types';

export const vehicleService = {
    getAllVehicles: async (
        signal?: AbortSignal
    ): Promise<Vehicle[]> => {
        const response = await api.get<Vehicle[]>(
            "/parking", 
            { signal }
        );

        return response.data;
    },

    addVehicle: async (
        vehicleData: CheckInRequest
    ): Promise<void> => {
        await api.post("/parking", vehicleData)
    },

    checkoutVehicle: async (
        licensePlate: string
    ): Promise<CheckoutReceipt> => {
        const response = await api.delete<ApiResponse<CheckoutReceipt>>(
            `/parking/${encodeURIComponent(licensePlate)}`
        );

        return response.data.data;
    }
}

