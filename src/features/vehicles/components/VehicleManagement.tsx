'use client';

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CarFront, CheckCircle, Filter, Loader2, Plus, RefreshCw, Search } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

import { handleApiError } from "@/utils/errors";

import type { Vehicle } from '../types';
import { vehicleService } from "../vehicleService";
import { vehicleKeys } from "../queryKeys";
import { useVehicles } from "../hooks/useVehicles";

import CheckoutConfirmModal from "./CheckoutConfirmModal";
import AddVehicleModal from "./AddVehicleModal";

const currencyFormatter = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD"
});

export default function VehicleManagement() {
    const queryClient = useQueryClient();
    const {
        data: vehicles,
        isPending,
        isFetching,
        isError,
        refetch
    } = useVehicles();
    const [processingId, setProcessingId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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
            await vehicleService.checkoutVehicle(plate);

            await queryClient.invalidateQueries({
                queryKey: vehicleKeys.lists(),
            });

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

    const handleVehicleAdded = async() => {
        await queryClient.invalidateQueries({
            queryKey: vehicleKeys.lists(),
        });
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
                    type="button"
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
                        aria-label="Search by license plate"
                        placeholder="Search by license plate..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                </div>
                <button 
                    type="button"
                    className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-all">
                    <Filter size={18} />
                    <span>Filters</span>
                </button>
            </div>
            {/* Background Refetch Indicator */}
            {isFetching && vehicles !== undefined && (
                <div
                    role="status"
                    className="flex items-center gap-2 text-sm text-slate-500"
                >
                    <RefreshCw 
                        size={16}
                        className="animate-spin"
                    />
                    Refreshing parking data...
                </div>
            )}
            {/* Background Refetch Error */}
            {isError && vehicles !== undefined && (
                <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
                >
                    <div className="flex items-center gap-2 text-sm text-amber-800">
                        <AlertCircle 
                            size={18} 
                            className="shrink-0"
                        />
                        <span>
                            Unable to refresh vehicles.
                            Showing previously loaded data.
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => void refetch()}
                        disabled={isFetching}
                        className="text-sm font-semibold text-amber-800 hover:underline disabled:opacity-50"
                    >
                        {isFetching ? "Retrying..." : "Try Again"}
                    </button>
                </div>
            )}
            {/* Data Table Area */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                {isPending? (
                /* Initial Loading State */
                <div
                    role="status"
                    className="flex flex-col items-center justify-center py-20 text-slate-400"
                >
                    <Loader2 className="animate-spin mb-2" size={32} />
                    <p>
                        {isFetching 
                            ? "Loading parking data..."
                            : "Waiting for connection..."}
                    </p>
                </div>
                ) : isError && vehicles === undefined ? (
                    /* Initial Error State */
                    <div
                        role="alert"
                        className="flex flex-col items-center justify-center py-20 px-4 text-center"
                    >
                        <AlertCircle
                            size={40} 
                            className="mb-4 text-red-500"
                        />
                        <p className="text-lg font-semibold text-slate-700">
                            Unable to load vehicles
                        </p>
                        <p className="mt-2 text-sm text-slate-500">Please check your connection and try again</p>
                        <button
                            type="button"
                            onClick={() => void refetch()}
                            disabled={isFetching}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={isFetching? "animate-spin" : ""}
                            />
                            {isFetching? "Retrying..." : "Try Again"}
                        </button>
                    </div>
                ): vehicles && vehicles.length > 0 ? (
                    /* Success State */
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
                                        <td className="px-6 py-4 text-slate-600 font-medium">
                                            {currencyFormatter.format(v.hourlyRate)}/hr
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button 
                                                type="button"
                                                onClick={() => triggerConfirmModal(v)}
                                                disabled={processingId !== null}
                                                className="inline-flex items-center gap-1.5 text-indigo-600 font-bold hover:text-indigo-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {isProcessing ? (
                                                    <>
                                                        <Loader2 className="animate-spin" size={16} />
                                                        Processing...
                                                    </>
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
                    /* Empty State */
                    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <CarFront size={48} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">No vehicles found</p>
                        <p className="text-sm text-slate-400">The parking lot is currently empty.</p>
                    </div>
                )}
            </div>
            {/* Checkout Confirmation Modal  */}
            <CheckoutConfirmModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmCheckout}
                vehicle={selectedVehicle}
            />

            {/* Add Vehicle Modal */}
            <AddVehicleModal 
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onVehicleAdded={handleVehicleAdded}
            />
        </div>
    )
}