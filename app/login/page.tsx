"use client";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import axios from "axios";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginPage() {
  const router = useRouter();
  
 
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<any>({}); 
  const [apiError, setApiError] = useState(""); 
  const [loading, setLoading] = useState(false);


  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    
    
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    if (apiError) setApiError("");
  };

 
  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setApiError("");

    
    const result = loginSchema.safeParse(formData);
    
    if (!result.success) {
   
      setErrors(result.error.flatten().fieldErrors);
      setLoading(false);
      return;
    }

    
    try {
      
      const res = await axios.post('http://localhost:3000/auth/login', formData);
      
      const token = res.data.access_token || res.data.token;

      if (!token) {
        throw new Error("No token received from server");
      }

      localStorage.setItem('token', token);
      
      router.refresh();
      router.push('/dashboard');

    } catch (err: any) {
      console.error("Login Error:", err);
      const message = err.response?.data?.message || "Login failed. Check your credentials.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh] bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-md w-96 border">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
        
        <div className="space-y-4">
          
          <div>
            <input 
                name="email" 
                placeholder="Email" 
                onChange={handleChange} 
                className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none text-gray-900" 
            />
            
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
          </div>

          
          <div>
            <input 
                name="password" 
                type="password" 
                placeholder="Password" 
                onChange={handleChange} 
                className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none text-gray-900" 
            />
           
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
          </div>

          
          {apiError && (
            <p className="text-red-500 text-sm text-center font-semibold bg-red-50 p-2 rounded">
                {apiError}
            </p>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full text-white py-3 rounded font-semibold transition ${loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'}`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
        
        <p className="text-center mt-4 text-sm text-gray-500">
            No account? <span onClick={() => router.push('/registration')} className="text-blue-600 cursor-pointer hover:underline">Register</span>
        </p>
      </form>
    </div>
  );
}