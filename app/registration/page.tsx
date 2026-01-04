"use client";
import { useState, FormEvent } from "react";
import { z } from "zod";
import Button from '../../components/button';
import Link from 'next/link'; 

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  department: z.string().min(2, "Department is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  gender: z.string().min(1, "Gender is required"),
  birthdate: z.string().min(1, "Birthdate is required"),
});

export default function RegisterPage() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [gender, setGender] = useState<string>(""); 
  const [birthdate, setBirthdate] = useState<string>("");
  const [error, setError] = useState<string>("");

  
  const [isRegistered, setIsRegistered] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = registerSchema.safeParse({ name, email, department, password, gender, birthdate });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    
    localStorage.setItem("user_email", email);
    localStorage.setItem("user_password", password);
    
  
    setError("");
    setIsRegistered(true); 
  };

  if (isRegistered) {
    return (
      <div>
        <h2>Registration Successful!</h2>
        <p>Your account has been created.</p>
        
        <br />
        
        <Link href="/login">
            <button>Go to Login Page</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Register New Admin</h1>
      
      <form onSubmit={handleSubmit}>
        
        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Full Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Department:</label>
            <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} />
        </div>

        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Password:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Gender:</label>
            <input type="radio" name="gender" value="Male" onChange={(e) => setGender(e.target.value)} /> Male
            <input type="radio" name="gender" value="Female" onChange={(e) => setGender(e.target.value)} style={{ marginLeft: '10px' }} /> Female
        </div>

        <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Birthdate:</label>
            <input type="date" value={birthdate} onChange={(e) => setBirthdate(e.target.value)} />
        </div>

        {error && <p style={{color: 'red'}}>{error}</p>}
        
        <Button text="Register" />
      </form>
    </div>
  );
}