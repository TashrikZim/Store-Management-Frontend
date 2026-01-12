import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* --- Hero Section (The Main Attraction) --- */}
      {/* Used a dark blue/slate theme that looks professional for tech */}
      <section className="flex flex-col items-center justify-center py-24 bg-slate-900 text-white text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
          Welcome to <span className="text-blue-500">PC Store</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10">
          Your ultimate destination for high-performance computers, components, and accessories. 
          Experience the future of technology with us.
        </p>
        
        {/* Buttons - These navigate to your Auth pages */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="/login" 
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition shadow-lg text-center"
          >
            Login to Account
          </Link>
          <Link 
            href="/registration" 
            className="px-8 py-3 bg-transparent border border-gray-500 hover:border-white hover:text-white text-gray-300 rounded-full font-semibold transition text-center"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* --- Features Section (Generic Store Info) --- */}
      {/* This works for everyone in the group because it's just static info */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800">
            Why Choose Us?
          </h2>
          <p className="text-gray-500 mt-2">We provide the best service in the industry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Feature 1 */}
          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-6">🚀</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">High Performance</h3>
            <p className="text-gray-600 leading-relaxed">
              We offer top-tier hardware optimized for gaming, rendering, and heavy workloads.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-6">💎</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              All our products are sourced from verified brands with official warranty support.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-6">🛡️</div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Secure Shopping</h3>
            <p className="text-gray-600 leading-relaxed">
              Your data is safe with us. We use advanced encryption for a secure shopping experience.
            </p>
          </div>

        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="mt-auto py-8 bg-slate-50 border-t border-slate-200 text-center">
        <p className="text-slate-600 font-medium">© 2026 PC Store. All rights reserved.</p>
        <p className="text-slate-400 text-sm mt-1">Designed for Excellence.</p>
      </footer>

    </div>
  );
}