'use client'
import { authClient } from '@/lib/auth-client'
import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

const LoginPage = () => {
  const {register,handleSubmit,formState:{errors}}=useForm()
  const [showPassword,setShowPassword]=useState(false)

  const handleLoginFun =async (data)=>{
    const {data:res,error} = await authClient.signIn.email({
      email:data.email,
      password:data.password,
      rememberMe:true,
      callbackURL:'/'
    })
    console.log(res,error)
  }


  return (
    <div className=' container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
      <div className='p-4 rounded-xl bg-white'>
        <h2 className='text-2xl font-bold items-center mb-6'>Login your accoutn?</h2>
      <form className='space-y-4' onSubmit={handleSubmit(handleLoginFun)}>
        <fieldset className="fieldset">
      <legend className="fieldset-legend">Enter your email</legend>
      <input type="email"  className="input" placeholder="Type your email" 
      {...register('email',{required:"email is required"})}

      />
      {errors.email && <p className='text-red-500 text-xl font-bold'>{errors.email.message}</p>}
      </fieldset>

        <fieldset className="fieldset relative">
      <legend className="fieldset-legend">Enter your password</legend>
      <input type={showPassword ? "text":"password"} name='password' className="input" placeholder="Type your password" 
      {...register('password',{required:"password is required"})}/>
      <span className=' absolute mt-3 right-0 mr-2'>
        {showPassword ? <Eye onClick={()=>setShowPassword(!showPassword)}/>:<EyeOff onClick={()=>setShowPassword(!showPassword)}/>}
      </span>
       {errors.password && <p className='text-red-500 text-xl font-bold'>{errors.password.message}</p>}
      </fieldset>
      <button className='btn w-full bg-slate-800 text-white cursor-pointer rounded-md'>
        Login
      </button>
      <Link href={'/register'}>Don't have an account ? <span className='text-green-500 font-bold'> Register</span></Link>
      </form>
      </div>
    </div>
  )
}

export default LoginPage