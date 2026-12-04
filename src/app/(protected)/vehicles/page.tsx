'use client';

import { CarFront, CheckCircle, Filter, Loader2, Plus, Search } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { Vehicle } from '@/features/vehicles/type';
import { vehicleService } from "@/features/vehicles/vehicleService";
import toast, { Toaster } from "react-hot-toast";
import CheckoutConfirmModal from "@/features/vehicles/components/CheckoutConfirmModal";
import { handleApiError } from "@/utils/errors";
import AddVehicleModal from "@/features/vehicles/components/AddVehicleModal";

export default function VehiclePage() {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [processingId, setProcessingId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

    const fetchVehicles = useCallback(async() => {
        try {
            const data = await vehicleService.getAllVehicles();
            setVehicles(data);
        } catch (error: unknown) {
           handleApiError(error)
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchVehicles();
    }, [fetchVehicles]);
    

    const triggerConfirmModal = (vehicle: Vehicle) => {
        setSelectedVehicle(vehicle);
        setIsModalOpen(true);
    }

    const handleConfirmCheckout = async () => {
        if (!selectedVehicle) return;

        const plate = selectedVehicle.licensePlate;
        setIsModalOpen(false);
        setProcessingId(plate);

        try {
            const result = await vehicleService.checkoutVehicle(plate);

            setVehicles((prev) => prev.filter((v) => v.licensePlate !== plate));
            toast.success(
                `Vehicle ${plate} checked out successfully!`,
                { duration: 3000, icon : '🚗' }
            )
        } catch(error: unknown) {
            handleApiError(error);
        } finally {
            setProcessingId(null);
            setSelectedVehicle(null);
        }
    }

    const handleVehicleAdded = (newVehicle: Vehicle) => {
        setVehicles((prev) => [newVehicle, ...prev]);
    }

    return (
        <div className="space-y-6">
            <Toaster position="top-right" />
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Vehicle Management</h1>
                    <p className="text-slate-500">View and manage all vehicles currently in the parking lot.</p>
                </div>
                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                >
                    <Plus size={20} />
                    <span>New Entry</span>
                </button>
            </div>
            {/* Filter & Search */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search by license plate..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/2"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-all">
                    <Filter size={18} />
                    <span>Filters</span>
                </button>
            </div>
            {/* Data Table Area */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                {isLoading? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Loader2 className="animate-spin mb-2" size={32} />
                    <p>Loading parking data...</p>
                </div>
                ): vehicles.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">License Plate</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Entry Time</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Rate</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {vehicles.map((v) => {
                                const isProcessing = processingId === v.licensePlate;
                                return (
                                    <tr key={v.licensePlate} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-slate-800">{v.licensePlate}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full uppercase">
                                            {v.vehicleType}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 text-sm">{new Date(v.entryTime).toLocaleString('en-AU')}</td>
                                    <td className="px-6 py-4 text-slate-600 text-medium">{v.hourlyRate}/hr</td>
                                    <td className="px-6 py-4 text-right">
                                        <button 
                                            onClick={() => triggerConfirmModal(v)}
                                            disabled={processingId !== null}
                                            className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
                                        >
                                            {isProcessing ? (
                                                <Loader2 className="animate-spin" size={16} />
                                            ): (
                                                <>
                                                    <CheckCircle className="mr-1.5" size={14} />
                                                    Checkout
                                                </>
                                            )}
                                        </button>
                                    </td>
                                </tr>
                             );
                            })}
                        </tbody>
                    </table>
                </div>
                ): (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <CarFront size={48} className="mb-4 opacity-20" />
                    <p className="text-lg font-medium">No vehicles found</p>
                    <p className="text-sm text-slate-400">The parking lot is currently empty.</p>
                </div>
                )}
            </div>
            <CheckoutConfirmModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmCheckout}
                vehicle={selectedVehicle}
            />

            <AddVehicleModal 
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onVehicleAdded={handleVehicleAdded}
            />
        </div>
    )
}