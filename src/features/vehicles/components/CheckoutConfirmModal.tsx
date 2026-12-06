'use client';

import { Vehicle } from "@/features/vehicles/types";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AlertTriangle, X } from "lucide-react";

interface CheckoutConfirmModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly onConfirm: () => void;
    readonly vehicle: Vehicle | null;
}

export default function CheckoutConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    vehicle
}: CheckoutConfirmModalProps) {
    if (!vehicle) return null;
    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            className="relative z-50"
        >
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"></div>
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                <DialogPanel className="bg-white rounded-2xl p-6 max-w-md w-full border-slate-100 shadow-2xl relative transition-all duration-200">
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="flex flex-col items-center text-center mt-2">
                        <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 mb-4">
                            <AlertTriangle size={24} />
                        </div>
                        <DialogTitle className="text-xl font-bold text-slate-800 mb-2">
                            Confirm Vehicle Checkout
                        </DialogTitle>
                        <div className="bg-slate-50 p-4 rounded-xl w-full my-3 text-left space-y-2 text-sm text-slate-600 border border-slate-100">
                            <p><strong>License Plate:</strong> <span className="text-slate-900 font-bold">{vehicle.licensePlate}</span></p>
                            <p><strong>Type:</strong> <span className="uppercase font-semibold">{vehicle.vehicleType}</span></p>
                            <p><strong>Entry Time:</strong> <span>{new Date(vehicle.entryTime).toLocaleString('en-AU')}</span></p>
                            <p><strong>Rate:</strong> <span className="font-medium">{vehicle.hourlyRate}/hr</span></p>
                        </div>
                        <p className="text-slate-500 text-sm">Are you sure you want to checkout for this vehicle?</p>
                    </div>
                    <div className="flex gap-3 mt-6">
                        <button
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                        >
                            Confirm and Pay
                        </button>
                    </div>
                </DialogPanel>
            </div>

        </Dialog>
    )
}