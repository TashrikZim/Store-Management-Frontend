"use client";
import { useState, FormEvent } from "react";
import { useRouter } from 'next/navigation';
import { z } from "zod";
import Button from '../../components/button';

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    
    const storedEmail = localStorage.getItem("user_email");
    const storedPassword = localStorage.getItem("user_password");

   
    if (email === storedEmail && password === storedPassword) {
      console.log("Login Successful");
      setError("");
      router.push('/dashboard');
    } else {
      
      setError("Invalid email or password! Please register first.");
    }
  };

  return (
    <div>
        <h1>Admin Login</h1>
        
        <form onSubmit={handleSubmit}>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Email: </label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Password: </label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <Button text="Login" />
        </form>
    </div>
  );
}