import type { Metadata } from "next";
import VehicleManagement from "@/features/vehicles/components/VehicleManagement";

export const metadata: Metadata = {
    title: "Active Parking",
};

export default function VehiclePage() {
    return <VehicleManagement />;
}