import { ParkingApiErrorResponse } from "@/types/Error";
import axios from "axios";
import toast from "react-hot-toast";


export const handleApiError = (error: unknown): void => {
    console.error("Captured API Error:", error);

    //Axios Request
    if (axios.isAxiosError<ParkingApiErrorResponse>(error)) {
        const serverError = error.response?.data;

        if (serverError) {
            // Model state
            if (serverError.errors) {
                const firstFieldErrors = Object.values(serverError.errors)[0];
                if (firstFieldErrors && firstFieldErrors.length > 0) {
                    toast.error(firstFieldErrors[0]);
                    return;
                }
            }

            // BadRequest, NotFound
            const errorMessage = serverError.message || serverError.title;
            if (errorMessage) {
                toast.error(errorMessage);
                return;
            }
        }

        // Network Error
        toast.error(`Network Error:', ${error.message}`);
        return;
    }

    // Exception
    if (error instanceof Error) {
        toast.error(error.message);
        return;
    }

    toast.error("An unexpected error occurred.")
}