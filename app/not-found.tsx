import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100 text-center">
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-xl text-gray-700 mt-4">Oops! This page does not exist.</p>
      <Link href="/dashboard" className="mt-6 px-6 py-3 bg-blue-600 text-white rounded shadow hover:bg-blue-700">
        Go Back Home
      </Link>
    </div>
  );
}