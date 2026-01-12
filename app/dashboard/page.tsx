"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();
  
  // State variables
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ title: "", description: "" });

  // --- Fetch 4: Get Profile ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
       router.push('/login');
       return;
    }
    
    // API Call to get dashboard data
    axios.get('http://localhost:3000/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
        console.log("Dashboard Data Found:", res.data); 
        setProfile(res.data);
        setLoading(false);
    })
    .catch((error) => {
        console.error("Dashboard Fetch Error:", error);
        
        if (error.response && error.response.status === 404) {
             alert("Error: '/admin/dashboard' URL not found!");
        }
        else if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            router.push('/login');
        } 
        else {
            setLoading(false);
        }
    });
  }, [router]);

  // --- Fetch 5: Send Notice ---
  const sendNotice = async (e: any) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
      await axios.post('http://localhost:3000/admin/notice', notice, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Notice Sent Successfully!");
      setNotice({ title: "", description: "" }); // Reset form
    } catch (err) {
      console.error("Notice Error:", err);
      alert("Failed to send notice. Check console for details.");
    }
  };
  
  // --- Logout Function ---
  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  // --- UI Render Logic ---
  if (loading) {
      return <div className="p-10 text-center text-xl font-semibold text-blue-600">Loading Dashboard Data...</div>;
  }

  // If loading finished but we have no profile (API Error)
  if (!profile) {
      return (
          <div className="p-10 text-center text-red-500">
              <h2 className="text-xl font-bold">Error Loading Profile</h2>
              <p>Could not fetch user data. Please check if the Backend is running.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
              >
                Retry
              </button>
          </div>
      );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard Overview</h1>
        <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
        >
            Logout
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Card 1: Profile Info */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">My Profile</h2>
              {/* --- NEW: Edit Profile Button --- */}
              <Link href="/dashboard/edit-profile" className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">
                  Edit Details
              </Link>
          </div>

          <div className="space-y-2 text-gray-600">
            <p><span className="font-bold">Name:</span> {profile?.fullName || "N/A"}</p>
            <p><span className="font-bold">Email:</span> {profile?.email || "N/A"}</p>
            <p><span className="font-bold">Mobile:</span> {profile?.mobile || "N/A"}</p>
            <p><span className="font-bold">City:</span> {profile?.city || "N/A"}</p>
            <p><span className="font-bold">Gender:</span> {profile?.gender || "N/A"}</p>
          </div>
          
          <div className="mt-6 border-t pt-4">
             {/* Updated ID to 12 (Hermione) so it works */}
             <Link href="/dashboard/users/12" className="text-blue-500 hover:underline">
                Test Dynamic Route (View User 12)
             </Link>
          </div>
        </div>

        {/* Card 2: Mailer Form */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Send Notice (Mailer)</h2>
          <form onSubmit={sendNotice} className="flex flex-col gap-3">
            <input 
              placeholder="Subject" 
              value={notice.title}
              onChange={(e) => setNotice({...notice, title: e.target.value})}
              className="border p-2 rounded focus:outline-blue-500" 
              required
            />
            <textarea 
              placeholder="Message Body..." 
              value={notice.description}
              onChange={(e) => setNotice({...notice, description: e.target.value})}
              className="border p-2 rounded focus:outline-blue-500 h-24" 
              required
            />
            <button type="submit" className="bg-slate-800 text-white py-2 rounded hover:bg-slate-700 transition">
                Send Notice
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}