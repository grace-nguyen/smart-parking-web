export type ValidationErrorFields = Record<string, string[]>;

export type ParkingApiErrorResponse = {
    message?: string;
    title?: string;
    status?: number;
    statusCode?: number;
    errors?: ValidationErrorFields;
}