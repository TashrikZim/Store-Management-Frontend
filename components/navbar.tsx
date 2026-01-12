"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="bg-slate-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Brand */}
        <Link href="/dashboard" className="text-xl font-bold hover:text-blue-400">
          AdminPanel
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 items-center">
          <Link href="/dashboard" className="hover:text-gray-300 transition">Dashboard</Link>
          {/* Dynamic Route Demo Link */}
          <Link href="/users/1" className="hover:text-gray-300 transition">User Details (Demo)</Link> 
          
          <button 
            onClick={handleLogout} 
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm font-semibold transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}