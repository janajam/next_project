'use client'

import { CldImage, CldUploadWidget } from 'next-cloudinary'
import React, { useState } from 'react'

interface CloundirayResult{
  public_id:string
}
const UploadPage=()=> {
const [publicId,setPublicId]=useState('')

  return (
    <>
    <CldUploadWidget 
    uploadPreset='zgbzumtt'
  
    onSuccess={(results)=>{
      console.log('success');
      
      const info = results.info as CloundirayResult
      setPublicId(info.public_id)
    }}
    onError={(error)=>{
      console.log('error')
    }}

    >
     {({ open }) => {
    return (
      <button onClick={() => open()}>
        Upload an Image
      </button>
    );
  }}

 
    </CldUploadWidget>

 {publicId&&
<CldImage
  width="96"
  height="60"
  src={publicId}
  sizes="100vw"
  alt="Description of my image"
  
/>}
</>
  )
}

export default UploadPage
