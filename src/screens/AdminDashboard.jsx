import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="py-12">
      <div className="glass-card max-w-4xl mx-auto p-10 rounded-[2.5rem]">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-8">Admin Dashboard</h1>
        <p className="text-slate-500 font-medium">Welcome to the control panel. Manage your store here.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-primary-50 p-6 rounded-3xl border border-primary-100 text-center">
            <h3 className="font-bold text-primary-900">Products</h3>
            <p className="text-2xl font-black text-primary-600 mt-2">Manage</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
            <h3 className="font-bold text-slate-900">Orders</h3>
            <p className="text-2xl font-black text-slate-600 mt-2">View All</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
            <h3 className="font-bold text-slate-900">Users</h3>
            <p className="text-2xl font-black text-slate-600 mt-2">Edit</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
