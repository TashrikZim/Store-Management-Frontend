// "use client";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import axios from "axios";
// import Link from "next/link";
// import Pusher from 'pusher-js';

// export default function Dashboard() {
//   const router = useRouter();
  
  
//   const [profile, setProfile] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [notice, setNotice] = useState({ title: "", description: "" });

//   // Notification States
//   const [notifications, setNotifications] = useState<any[]>([]);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [unreadCount, setUnreadCount] = useState(0);


//   useEffect(() => {
//     const pusher = new Pusher('f6c17c53ac3a9f03eb3f', { cluster: 'ap2' });
//     const channel = pusher.subscribe('notice-channel');

//     channel.bind('new-notice', function(data: any) {
//       const newNotif = {
//         id: Date.now(),
//         title: data.message,
//         desc: data.description,
//         time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       };
//       setNotifications((prev) => [newNotif, ...prev]);
//       setUnreadCount((prev) => prev + 1);
//     });

//     return () => {
//       pusher.unsubscribe('notice-channel');
//       pusher.disconnect();
//     };
//   }, []);

//   // FETCH PROFILE DATA
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) { router.push('/login'); return; }
    
//     axios.get('http://localhost:3000/admin/dashboard', {
//         headers: { Authorization: `Bearer ${token}` }
//     }).then(res => {
//         setProfile(res.data);
//         setLoading(false);
//     }).catch(() => {
//         setLoading(false);
//     });
//   }, [router]);


//   const toggleNotifications = () => setShowDropdown(!showDropdown);

//   const sendNotice = async (e: any) => {
//     e.preventDefault();
//     const token = localStorage.getItem('token');
//     try {
//       await axios.post('http://localhost:3000/admin/notice', notice, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setNotice({ title: "", description: "" }); 
//       alert("Notice Sent!");
//     } catch (err) {
//       alert("Failed to send notice.");
//     }
//   };
  
//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     router.push('/login');
//   };

//   if (loading) return <div className="p-10 text-center font-bold text-blue-600">Loading...</div>;
//   if (!profile) return <div className="p-10 text-center text-red-500">Error Loading Profile</div>;

//   return (
//     <div className="max-w-6xl mx-auto p-6 relative">
      
      
//       <div className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow-sm">
//         <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
        
//         <div className="flex items-center gap-6">
            
//             {/* BELL*/}
//             <div className="relative">
//                 <button onClick={toggleNotifications} className="p-2 rounded-full hover:bg-gray-100 transition relative">
                    
                    
//                     <svg 
//                         xmlns="http://www.w3.org/2000/svg" 
//                         fill="none" 
//                         viewBox="0 0 24 24" 
//                         strokeWidth={2} 
//                         stroke="currentColor" 
                        
//                         className="w-8 h-8 text-purple-900" 
//                     >
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
//                     </svg>

                    
//                     {unreadCount > 0 && (
//                         <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-bounce">
//                             {unreadCount}
//                         </span>
//                     )}
//                 </button>

//                 {/*  DROPDOWN MENU */}
//                 {showDropdown && (
//                     <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden">
//                         <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
//                             <span className="font-semibold text-sm text-gray-700">Notifications</span>
//                             <button onClick={() => setUnreadCount(0)} className="text-xs text-blue-600 hover:underline">
//                                 Mark all read
//                             </button>
//                         </div>
//                         <div className="max-h-64 overflow-y-auto">
//                             {notifications.length === 0 ? (
//                                 <div className="p-4 text-center text-gray-400 text-sm">No new notifications</div>
//                             ) : (
//                                 notifications.map((notif) => (
//                                     <div key={notif.id} className="p-3 border-b hover:bg-blue-50 transition cursor-pointer">
//                                         <div className="flex justify-between items-start">
//                                             <p className="text-sm font-bold text-gray-800">{notif.title}</p>
//                                             <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{notif.time}</span>
//                                         </div>
//                                         <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notif.desc}</p>
//                                     </div>
//                                 ))
//                             )}
//                         </div>
//                     </div>
//                 )}
//             </div>

//             {/* LOGOUT BUTTON */}
//             <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow text-sm font-medium">
//                 Logout
//             </button>
//         </div>
//       </div>
      
      
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
//         {/*PROFILE */}
//         <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
//           <div className="flex justify-between items-center mb-4">
//               <h2 className="text-xl font-semibold text-gray-700">My Profile</h2>
//               <Link href="/dashboard/edit-profile" className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">
//                 Edit Details
//               </Link>
//           </div>
//           <div className="space-y-2 text-gray-600">
//             <p><span className="font-bold">Name:</span> {profile?.fullName || "N/A"}</p>
//             <p><span className="font-bold">Email:</span> {profile?.email || "N/A"}</p>
//             <p><span className="font-bold">Mobile:</span> {profile?.mobile || "N/A"}</p>
//             <p><span className="font-bold">City:</span> {profile?.city || "N/A"}</p>
//           </div>
//           <div className="mt-6 border-t pt-4">
//              <Link href="/dashboard/users/2" className="text-blue-500 hover:underline">View User 2</Link>
//           </div>
//         </div>

//         {/* --- CARD 2: SEND NOTICE FORM --- */}
//         <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
//           <h2 className="text-xl font-semibold mb-4 text-gray-700">Send Notice</h2>
//           <form onSubmit={sendNotice} className="flex flex-col gap-3 text-gray-400">
//             <input 
//               placeholder="Subject" 
//               value={notice.title}
//               onChange={(e) => setNotice({...notice, title: e.target.value})}
//               className="border p-2 rounded focus:outline-blue-500" 
//               required
//             />
//             <textarea 
//               placeholder="Message Body..." 
//               value={notice.description}
//               onChange={(e) => setNotice({...notice, description: e.target.value})}
//               className="border p-2 rounded focus:outline-blue-500 h-24" 
//               required
//             />
//             <button type="submit" className="bg-slate-800 text-white py-2 rounded hover:bg-slate-700 transition">
//                 Send Notice
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }















"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import Pusher from 'pusher-js';

export default function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState({ title: "", description: "" });
  
  const [targetUserId, setTargetUserId] = useState("");

  const [notifications, setNotifications] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);


  useEffect(() => {
    const pusher = new Pusher('f6c17c53ac3a9f03eb3f', { cluster: 'ap2' });
    const channel = pusher.subscribe('notice-channel');

    channel.bind('new-notice', function(data: any) {
      const newNotif = {
        id: Date.now(),
        title: data.message,
        desc: data.description,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setNotifications((prev) => [newNotif, ...prev]);
      setUnreadCount((prev) => prev + 1);
    });

    return () => {
      pusher.unsubscribe('notice-channel');
      pusher.disconnect();
    };
  }, []);

  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { router.push('/login'); return; }
    
    axios.get('http://localhost:3000/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
        setProfile(res.data);
        setLoading(false);
    }).catch(() => {
        setLoading(false);
    });
  }, [router]);


  const toggleNotifications = () => setShowDropdown(!showDropdown);

  const sendNotice = async (e: any) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:3000/admin/notice', notice, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotice({ title: "", description: "" }); 
      alert("Notice Sent!");
    } catch (err) {
      alert("Failed to send notice.");
    }
  };
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (loading) return <div className="p-10 text-center font-bold text-blue-600">Loading...</div>;
  if (!profile) return <div className="p-10 text-center text-red-500">Error Loading Profile</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 relative">
      
     
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
        
        <div className="flex items-center gap-6">
            
           
            <div className="relative">
                <button onClick={toggleNotifications} className="p-2 rounded-full hover:bg-gray-100 transition relative">
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        strokeWidth={2} 
                        stroke="currentColor" 
                        className="w-8 h-8 text-purple-900" 
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                    </svg>

                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-bounce">
                            {unreadCount}
                        </span>
                    )}
                </button>

              
                {showDropdown && (
                    <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden">
                        <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
                            <span className="font-semibold text-sm text-gray-700">Notifications</span>
                            <button onClick={() => setUnreadCount(0)} className="text-xs text-blue-600 hover:underline">
                                Mark all read
                            </button>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-4 text-center text-gray-400 text-sm">No new notifications</div>
                            ) : (
                                notifications.map((notif) => (
                                    <div key={notif.id} className="p-3 border-b hover:bg-blue-50 transition cursor-pointer">
                                        <div className="flex justify-between items-start">
                                            <p className="text-sm font-bold text-gray-800">{notif.title}</p>
                                            <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{notif.time}</span>
                                        </div>
                                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notif.desc}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* LOGOUT BUTTON */}
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow text-sm font-medium">
                Logout
            </button>
        </div>
      </div>
      
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">My Profile</h2>
              <Link href="/dashboard/edit-profile" className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">
                Edit Details
              </Link>
          </div>
          <div className="space-y-2 text-gray-600">
            <p><span className="font-bold">Name:</span> {profile?.fullName || "N/A"}</p>
            <p><span className="font-bold">Email:</span> {profile?.email || "N/A"}</p>
            <p><span className="font-bold">Mobile:</span> {profile?.mobile || "N/A"}</p>
            <p><span className="font-bold">City:</span> {profile?.city || "N/A"}</p>
          </div>
          
         
          <div className="mt-6 border-t pt-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Search Admin</p>
            
            {/* Search Bar */}
            <div className="flex gap-2 mb-3">
                <input 
                type="text" 
                placeholder="Enter User ID..." 
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                className="w-full text-sm border bg-slate-50 border-slate-200 rounded px-3 py-1 outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-900" 
                />
                <button 
                onClick={() => {
                    if(targetUserId) router.push(`/dashboard/users/${targetUserId}`);
                }}
                className="bg-slate-800 text-white text-xs px-3 py-1 rounded hover:bg-slate-700 transition font-bold"
                >
                GO
                </button>
            </div>

            
            <div className="flex flex-wrap gap-2">
                <Link href="/dashboard/users/1" className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full border border-blue-100 hover:bg-blue-100 transition">
                User 1
                </Link>
                <Link href="/dashboard/users/2" className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full border border-blue-100 hover:bg-blue-100 transition">
                User 2
                </Link>
                <Link href="/dashboard/admins" className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full border border-gray-200 hover:bg-gray-200 transition">
                All Admins
                </Link>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Send Notice</h2>
          <form onSubmit={sendNotice} className="flex flex-col gap-3 text-gray-400">
            <input 
              placeholder="Subject" 
              value={notice.title}
              onChange={(e) => setNotice({...notice, title: e.target.value})}
              className="border p-2 rounded focus:outline-blue-500 text-gray-900" 
              required
            />
            <textarea 
              placeholder="Message Body..." 
              value={notice.description}
              onChange={(e) => setNotice({...notice, description: e.target.value})}
              className="border p-2 rounded focus:outline-blue-500 h-24 text-gray-900" 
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