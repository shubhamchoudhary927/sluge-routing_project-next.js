import React from 'react'
import Link from 'next/link';

export default function page() {
  return (
    <div className = 'flex justify-center items-center h-screen flex-col gap-5'>
      <>
      <h5> CONTACT OUR OFFICIAL GMAIL</h5>
      <h2>shubhamchoudhary6261@gmail.com</h2>
      <Link 
      href = "/aboutus"
      className ="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold shadow-md">
      about us</Link>
      <Link 
      href = "/carier"
      className ='px-6 py-3 bg-green-600 text-white rounded-lg font-semibold '>
        carier
      </Link>
      <Link
      href="/templechoosing"
      className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold ">
      goto templechoosing</Link>
      <Link href="/test"
      className="px-6 py-3 bg-yellow-600 text-white rounded-lg font-semibold shadow-md">
      go to test page
      </Link>
      </>
    </div>
  )
}

