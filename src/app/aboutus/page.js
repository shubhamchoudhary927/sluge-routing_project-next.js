import React from 'react'
import Link from "next/link";

export default function page() {
  return (
    <div className="flex justify-center items-center h-screen flex-col gap-4">
      <p>we are genuine</p>

      <Link 
        href="/carier"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-md"
      >
        Go to Carier
      </Link>
      
    </div>
  )
}
