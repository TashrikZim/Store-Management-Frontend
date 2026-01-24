"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

interface Admin {
  id: number;
  fullName: string;
  email: string;
  mobile: string;
  city: string;
}

export default function AllAdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/admin/all', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAdmins(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch admin list.");
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold text-blue-600">Loading Admin List...</div>;
  if (error) return <div className="p-10 text-center text-red-500 font-bold">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">All Registered Admins</h1>
        <Link href="/dashboard" className="px-4 py-2 bg-slate-200 text-slate-700 rounded hover:bg-slate-300 transition">
          Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 text-sm uppercase tracking-wider border-b">
              <th className="p-4 font-semibold">ID</th>
              <th className="p-4 font-semibold">Full Name</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Mobile</th>
              <th className="p-4 font-semibold">City</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {admins.map((admin) => (
              <tr key={admin.id} className="hover:bg-blue-50 transition">
                <td className="p-4 text-gray-500">#{admin.id}</td>
                <td className="p-4 font-medium text-gray-900">{admin.fullName}</td>
                <td className="p-4 text-blue-600">{admin.email}</td>
                <td className="p-4 text-gray-600">{admin.mobile}</td>
                <td className="p-4 text-gray-600">{admin.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {admins.length === 0 && (
            <div className="p-8 text-center text-gray-500">No admins found.</div>
        )}
      </div>
    </div>
  );
}