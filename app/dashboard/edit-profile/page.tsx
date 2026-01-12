"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function EditProfile() {
  const router = useRouter();
  
  // State to store the ID (needed for the update URL)
  const [userId, setUserId] = useState<number | null>(null);

  // State to store form data
  const [formData, setFormData] = useState({
    fullName: '',
    city: '',
    mobile: '',
    gender: ''
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 1. Fetch Current Data (Read)
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
          router.push('/login');
          return;
      }
      try {
        // Fetch data from Dashboard to get the current values AND the ID
        const res = await axios.get('http://localhost:3000/admin/dashboard', {
            headers: { Authorization: `Bearer ${token}` }
        });

        // Save the ID for later use in the Update function
        if (res.data.id) {
            setUserId(res.data.id);
        }

        // Pre-fill the form
        setFormData({
            fullName: res.data.fullName || '',
            city: res.data.city || '',
            mobile: res.data.mobile || '',
            gender: res.data.gender || ''
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load profile data. Make sure Backend is running.");
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  // 2. Handle Update (Update)
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // --- VALIDATION (Required for Marks) ---
    if (formData.mobile.length < 11) {
        setError("Validation Error: Mobile number must be at least 11 digits.");
        return;
    }

    if (!userId) {
        setError("Error: User ID not found. Cannot update.");
        return;
    }

    try {
      const token = localStorage.getItem('token');
      
      // Send PUT request to specific ID
      await axios.put(`http://localhost:3000/admin/profile/${userId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("Profile Updated Successfully!");
      router.push('/dashboard'); // Go back to dashboard to see changes
      
    } catch (err) {
      console.error(err);
      setError("Update failed. Check console for details.");
    }
  };

  if (loading) return <div className="p-10 text-center text-blue-600 font-bold">Loading Profile Data...</div>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border">
        <h1 className="text-2xl font-bold mb-6 text-slate-800 text-center">Edit Profile</h1>
        
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
              <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
              <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  required
              />
          </div>
          
          <div>
              <label className="block text-gray-700 font-semibold mb-1">City</label>
              <input 
                  type="text" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  required
              />
          </div>
          
          <div>
              <label className="block text-gray-700 font-semibold mb-1">Mobile (11+ digits)</label>
              <input 
                  type="text" 
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  required
              />
          </div>

          <div>
              <label className="block text-gray-700 font-semibold mb-1">Gender</label>
              <select 
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  required
              >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
              </select>
          </div>
          
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition duration-200">
              Update Profile
          </button>
          
          <button 
            type="button"
            onClick={() => router.back()}
            className="w-full bg-gray-200 text-gray-700 font-bold py-2 rounded hover:bg-gray-300 transition duration-200 mt-2"
          >
              Cancel
          </button>
        </form>
      </div>
    </div>
  );
}