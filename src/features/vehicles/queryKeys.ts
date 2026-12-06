export const vehicleKeys = {
    all: ["vehicles"] as const,
    lists: () => 
        [...vehicleKeys.all, "list"] as const,
}