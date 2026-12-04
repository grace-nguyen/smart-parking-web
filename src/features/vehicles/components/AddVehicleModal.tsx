'use client';

import { Vehicle, VehicleFormData, VehicleType } from "@/features/vehicles/type";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Loader2, PlusCircle, X } from "lucide-react";
import { useState } from "react";

interface AddVehicleModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly onVehicleAdded: (newVehicle: Vehicle) => void;
}

const initialFormSate: VehicleFormData = {
    licensePlate: '',
    vehicleType: 0,
    hourlyRate: 10
}

export default function AddVehicleModal({ isOpen, onClose, onVehicleAdded }: AddVehicleModalProps) {
    const [formData, setFormData] = useState<VehicleFormData>(initialFormSate);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = () => {}
    const handleTypeChange = () => {}
    const handleSubmit = () => {}

    return (
        <Dialog 
            open={isOpen}
            onClose={onClose}
            className="relative z-50"
        >
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"></div>

            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                <DialogPanel className="bg-white rounded-2xl p-6 max-w-md w-full border border-slate-100 shadow-2xl relative">
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
                    >
                       <X  size={20} />
                    </button>

                    <div className="flex items-center gap-2 mb-4 text-indigo-600">
                        <PlusCircle size={24} />
                        <DialogTitle className="text-xl font-bold text-slate-800">New Vehicle Entry</DialogTitle>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">License Plate</label>
                            <input 
                                type="text"
                                name="licensePlate"
                                placeholder="e.g., 3XHJ-CUGI"
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 uppercase font-semibold text-slate-800"
                                maxLength={10}
                                disabled={isSubmitting}
                            />
                        </div>

                         {/** Vehicle type */}
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Vehicle Type</label>
                            <select
                                name="vehicleType"
                                value={formData.vehicleType}
                                onChange={handleTypeChange}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-medium "
                                disabled={isSubmitting}
                            >
                                <option value={VehicleType.Car}>Car</option>
                                <option value={VehicleType.Van}>Van</option>
                                <option value={VehicleType.Motorbike}>Motorbike</option>
                            </select>
                         </div>
                         
                         {/** Price */}
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Hourly Rate ($)</label>
                            <input 
                                type="number"
                                name="hourlyRate"
                                value={formData.hourlyRate}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-medium"
                                min={0}
                                max={200}
                                disabled={isSubmitting}
                            />
                         </div>

                        <div className="flex gap-3 mt-6 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                            >
                                {isSubmitting? <Loader2 className="animate-spin" size={18} /> : "Park Vehicle"}
                            </button>
                        </div>
                    </form>
                </DialogPanel>
            </div>
        </Dialog>
    )
}