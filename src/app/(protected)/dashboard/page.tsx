import type { Metadata } from "next";
import { Car, User, CircleDollarSign, Clock } from 'lucide-react';

export const metadata: Metadata = {
    title: "Overview",
};

const stats = [
    { label: 'Vehicles In', value: '42', icon: Car, color: 'bg-blue-500'  },
    { label: 'Available Slots', value: '158', icon: User, color: 'bg-green-500' },
    { label: 'Today Revenue', value: '$1,240', icon: CircleDollarSign, color: 'bg-indigo-500' },
    { label: 'Avg. Duration', value: '2.5h', icon: Clock, color: 'bg-orange-500' }
];

export default function DashboardOverview() {
  return (
    <div className='space-y-8'>
        <div>
            <h1 className='text-2xl font-bold text-slate-800'>System Overview</h1>
            <p className='text-slate-500'>Welcome back! Here is what&apos;s happening today.</p>
        </div>
        {/* Stats Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {stats.map((item) => (
                <div key={item.label} className='bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all'>
                    <div className='flex items-center justify-between mb-4'>
                        <div className={`p-3 rounded-xl text-white ${item.color}`}>
                            <item.icon size={24} />
                        </div>
                    </div>
                    <p className='text-sm font-medium text-slate-500'>{item.label}</p>
                    <h3 className='text-2xl font-bold text-slate-800 mt-1'>{item.value}</h3>
                </div>
            ))}
        </div>

        {/* Placeholder for Charts or Recent Activities  */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            <div className='lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100'>
                <h3 className='font-bold text-slate-800 mb-4'>Recent Transaction</h3>
                <div className='flex items-center justify-center h-48 border-2 border-dashed border-slate-100 rounded-xl text-slate-400'>
                    Transaction chart or table will be here
                </div>
            </div>

            <div className='bg-white p-6 rounded-2xl border border-slate-100'>
                <h3 className='font-bold text-slate-800 mb-4'>Quick Actions</h3>
                <div className='space-y-3'>
                    <button className='w-full py-3 bg-indigo-50 text-slate-700 font-bold rounded-2xl hover:bg-indigo-100 hover:cursor-pointer transition-colors'>Add New Entry</button>
                    <button className='w-full py-3 bg-slate-50 text-slate-700 font-bold rounded-2xl hover:bg-slate-100 transition-colors'>Export Report</button>
                </div>
            </div>

        </div>
    </div>
  );
}
