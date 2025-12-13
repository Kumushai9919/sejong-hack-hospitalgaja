"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    // Check if we're on demo page and show badge in "After" mode
    if (pathname === "/demo") {
      // Listen for mode changes from DemoToggle component
      const handleModeChange = (e: CustomEvent) => {
        setShowBadge(e.detail.mode === "after");
      };
      
      window.addEventListener("modeChange" as any, handleModeChange);
      return () => window.removeEventListener("modeChange" as any, handleModeChange);
    }
  }, [pathname]);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-indigo-600">
                HospitalGaja
              </h1>
              <span className="text-gray-500 text-sm">호스피탈가자</span>
            </Link>
            
            {showBadge && (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full border border-green-300 animate-pulse">
                🟢 Plugin Active
              </span>
            )}
          </div>

          <nav className="flex gap-6">
            <Link
              href="/demo"
              className={`text-sm font-medium transition-colors ${
                pathname === "/demo"
                  ? "text-indigo-600"
                  : "text-gray-600 hover:text-indigo-600"
              }`}
            >
              Demo
            </Link>
            <Link
              href="/pitch"
              className={`text-sm font-medium transition-colors ${
                pathname === "/pitch"
                  ? "text-indigo-600"
                  : "text-gray-600 hover:text-indigo-600"
              }`}
            >
              Pitch
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
