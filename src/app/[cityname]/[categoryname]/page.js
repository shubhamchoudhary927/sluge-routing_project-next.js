import React from 'react'

export default async function page({params}) {
    const {cityname,categoryname } = await params
    console.log(cityname,categoryname )
    
    return (
    <div className='h-screen flex justify-center items-center color-yelow'>
      <h1> {cityname} in {categoryname}</h1>
    </div>
  )
}
