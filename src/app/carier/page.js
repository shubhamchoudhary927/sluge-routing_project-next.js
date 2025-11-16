import React from 'react'
import Link from "next/link";

export default function page() {
  return (
  <div className="flex justify-center items-center h-screen flex-col gap-4">
      <p> we are hiring</p>

      <Link
       href="/aboutus"
      className="px-6 py-3 bg-yellow-600 text-white rounded-lg font-semibold shadow-md"
      >
        go to aboutus
      </Link>
      <Link 
      href="/contactus"
      className="px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold shadow-md"
      >go to contactus
      </Link>
      <button
  style={{
    padding: "10px 20px",
    background: "blue",
    color: "white",
    borderRadius: "5px",
  }}
>
  Save
</button>

    </div>
  );
}
