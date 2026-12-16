import { useQuery } from "@tanstack/react-query";
import { vehicleKeys } from "../queryKeys";
import { vehicleService } from "../vehicleService";

export function useVehicles() {
    return useQuery({
        queryKey: vehicleKeys.lists(),
        queryFn: ({ signal }) => 
            vehicleService.getAllVehicles(signal),
    })
}