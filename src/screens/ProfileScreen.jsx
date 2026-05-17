import React from 'react';
import { useSelector } from 'react-redux';

const ProfileScreen = () => {
  const { userInfo } = useSelector((state) => state.user);

  return (
    <div className="py-12">
      <div className="glass-card max-w-2xl mx-auto p-10 rounded-[2.5rem]">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-8">User Profile</h1>
        <div className="space-y-4">
          <p><strong>Name:</strong> {userInfo?.name}</p>
          <p><strong>Email:</strong> {userInfo?.email}</p>
          <p><strong>Role:</strong> {userInfo?.isAdmin ? 'Administrator' : 'Customer'}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
