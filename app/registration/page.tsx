"use client";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import axios from "axios";
import { z } from "zod";

// --- 1. Constants & Schema ---
const GENDERS = ["Male", "Female"] as const;

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  mobile: z.string().regex(/^\d{11}$/, "Mobile number must be 11 digits"),
  
  // FIX: Simplest possible Enum. No second argument = No Overload Error.
  gender: z.enum(GENDERS), 
  
  city: z.string().min(3, "City name must be at least 3 characters"),
});

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [serverError, setServerError] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "", // Starts empty
    city: ""
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field when user types/selects
    if (errors[name]) {
      setErrors({ ...errors, [name]: [] });
    }
    setServerError("");
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setServerError("");

    // --- 2. Validate ---
    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setLoading(false);
      return;
    }

    // --- 3. API Logic ---
    try {
      // A. Register
      await axios.post('http://localhost:3000/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      // B. Login
      const loginRes = await axios.post('http://localhost:3000/auth/login', {
        email: formData.email,
        password: formData.password
      });
      const token = loginRes.data.access_token;

      // C. Profile Setup
      await axios.post('http://localhost:3000/admin/profile', {
        fullName: formData.name,
        mobile: formData.mobile,
        gender: formData.gender,
        city: formData.city
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      localStorage.removeItem('token'); 
      alert("Registration Successful! Please Login.");
      router.push('/login');

    } catch (error: any) {
      console.error("Error:", error);
      setServerError(error.response?.data?.message || "Registration Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-10 min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Create Admin Account</h2>
        
        {serverError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm text-center">
            {serverError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Name */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600">Full Name</label>
            <input 
              name="name" 
              placeholder="Full Name" 
              onChange={handleChange} 
              className={`border p-2 rounded w-full outline-none focus:ring-2 ${errors.name ? 'border-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600">Email</label>
            <input 
              name="email" 
              type="email" 
              placeholder="Email" 
              onChange={handleChange} 
              className={`border p-2 rounded w-full outline-none focus:ring-2 ${errors.email ? 'border-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600">Password</label>
            <input 
              name="password" 
              type="password" 
              placeholder="******" 
              onChange={handleChange} 
              className={`border p-2 rounded w-full outline-none focus:ring-2 ${errors.password ? 'border-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
          </div>
          
          <div className="col-span-1 md:col-span-2 border-t my-2"></div> 

          {/* Mobile */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600">Mobile</label>
            <input 
              name="mobile" 
              placeholder="017xxxxxxxx" 
              onChange={handleChange} 
              className={`border p-2 rounded w-full outline-none focus:ring-2 ${errors.mobile ? 'border-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile[0]}</p>}
          </div>

          {/* Gender (RADIO BUTTONS) */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600 mb-2">Gender</label>
            <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="gender" 
                        value="Male" 
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                    />
                    <span>Male</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                        type="radio" 
                        name="gender" 
                        value="Female" 
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                    />
                    <span>Female</span>
                </label>
            </div>
            {errors.gender && <p className="text-red-500 text-xs mt-1">Please select a gender</p>}
          </div>

          {/* City */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-600">City</label>
            <input 
              name="city" 
              placeholder="City" 
              onChange={handleChange} 
              className={`border p-2 rounded w-full outline-none focus:ring-2 ${errors.city ? 'border-red-500' : 'focus:ring-blue-500'}`}
            />
            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city[0]}</p>}
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading} 
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:bg-blue-300"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account? <span onClick={() => router.push('/login')} className="text-blue-600 cursor-pointer hover:underline font-semibold">Login here</span>
        </p>
      </form>
    </div>
  );
}