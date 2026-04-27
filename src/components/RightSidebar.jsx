"use client"
import { authClient } from '@/lib/auth-client';
import React from 'react'
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from "react-icons/fc";


const RightSidebar = () => {

  const handleGoogleSignIN = async()=>{
    const data = await authClient.signIn.social({
      provider:'google'
    })
  }
  const handleGithubSignIN = async()=>{
    const data = await authClient.signIn.social({
      provider:"github"
    })
  }

  return (
    <div>
        <h2 className='font-bold text-lg mb-3 text-center'>Login with</h2>
       <div className='flex flex-col gap-2'>
         <button onClick={handleGoogleSignIN} className='btn border-blue-500 text-blue-500'>
            <FcGoogle/>
            Login with google
        </button>
        <button onClick={handleGithubSignIN} className='btn border-black'>
            <FaGithub/>
            Login with github
        </button>
       </div>
    </div>
  )
}

export default RightSidebar