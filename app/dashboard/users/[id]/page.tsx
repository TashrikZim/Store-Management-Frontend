"use client";
import React, { useEffect, useState, use } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

// Type definition update: params is now a Promise in Next.js 15
export default function UserDetails({ params }: { params: Promise<{ id: string }> }) {
  
  // FIX: Unwrap the params Promise using React.use()
  const { id } = use(params);

  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
            return;
        }

        // Use the unwrapped 'id' here
        const res = await axios.get(`http://localhost:3000/admin/profile/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        setUser(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("User details not found.");
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, router]);

  if (loading) return <div className="p-10 text-center text-blue-600 font-bold">Loading User ID: {id}...</div>;

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <div className="bg-white p-8 rounded-xl shadow-lg border w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-slate-800 mb-2 text-center">User Details</h1>
        <p className="text-gray-500 mb-6 text-center">
            Viewing Profile for ID: <span className="text-blue-600 font-mono font-bold text-lg">{id}</span>
        </p>

        {error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
            <p><strong>Error:</strong> {error}</p>
            <p className="text-xs mt-1">(Check if Backend has GET /admin/profile/:id)</p>
          </div>
        ) : (
          <div className="space-y-4">
             <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">Full Name:</span>
                <span className="text-gray-900">{user?.fullName || "N/A"}</span>
             </div>
             <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">Email:</span>
                <span className="text-gray-900">{user?.email || "N/A"}</span>
             </div>
             <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">Mobile:</span>
                <span className="text-gray-900">{user?.mobile || "N/A"}</span>
             </div>
             <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">City:</span>
                <span className="text-gray-900">{user?.city || "N/A"}</span>
             </div>
             <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-700">Gender:</span>
                <span className="text-gray-900">{user?.gender || "N/A"}</span>
             </div>
          </div>
        )}

        <button 
          onClick={() => router.back()} 
          className="mt-8 w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-700 transition"
        >
          Go Back to Dashboard
        </button>
      </div>
    </div>
  );
}