export type ValidationErrorFields = {
    [key: string] : string[];
}

export type ParkingApiErrorResponse = {
    message?: string;
    title?: string;
    status?: string;
    errors?: ValidationErrorFields;
}