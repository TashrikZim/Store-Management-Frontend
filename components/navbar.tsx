import Link from 'next/link';

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/login">Login</Link></li>
        <li><Link href="/registration">Register</Link></li>
        <li><Link href="/about">About</Link></li>
      </ul>
      <hr />
    </nav>
  );
}