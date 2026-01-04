import Navbar from "@/components/navbar";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div>
      
      <h1>Admin Dashboard</h1>
      <p>Welcome. Select a user to manage:</p>

      
      <h3>User Management:</h3>
      <ul>
        <li><Link href="/dashboard/users/101">Manage User 101</Link></li>
        <li><Link href="/dashboard/users/102">Manage User 102</Link></li>
        <li><Link href="/dashboard/users/205">Manage User 205</Link></li>

        <li><Link href="/">Go Back To Home Page</Link></li>

      </ul>
    </div>
    
  );
  
}