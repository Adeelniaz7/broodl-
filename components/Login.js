'use client'
import { Fugaz_One } from 'next/font/google';
import React,{useState} from 'react'
import Button from './Button';
import { useAuth } from '@/Context/Context';

const fugaz= Fugaz_One({ subsets: ["latin"],weight:['400']});

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('')
  const [isRegister,setIsRegister]=useState(false)
  const [authenticating,setAuthenticating]=useState(false)
  const { signup, login} = useAuth()

  async function handleSubmit(){
    if (!email || !password){
      alert('Please enter both email and password')
      return
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters long')
      return
    }
    setAuthenticating(true)
    try {
      if (isRegister) {
        console.log('Signing up a new user')
        await signup(email.trim(),password)
      } else {
        console.log('Logging in existing user')
        await login(email.trim(),password)
      }
    } catch (err) {
      console.log(err.message)
      alert(err.message)
    } finally {
      setAuthenticating(false)
    }
   
  }
  return (
    <div className='flex flex-col flex-1 justify-center 
    items-center gap-4'>
      <h3 className={' text-4xl sm:text-5xl md:text-6xl ' + fugaz.className } >
        {isRegister ? 'Register' :'Log In'}
      </h3>
      <p>You&#39;re one step away!</p>
      <input value={email} onChange={(e)=>{setEmail(e.target.value)}} className=' w-full max-w-xl mx-auto px-3 duration-200 
      hover:border-indigo-600
      focus:border-indigo-600  py-2 sm:py-3 border border-solid
       border-indigo-400 rounded-full outline-none ' placeholder='Email'/>
      <input value={password} onChange={(e)=>{setPassword(e.target.value)}} className=' w-full max-w-xl mx-auto px-3 duration-200
      hover:border-indigo-600
      focus:border-indigo-600 py-2 sm:py-3 border border-solid
      border-indigo-400  rounded-full outline-none' placeholder='Password' type='Password' />
      <div className=' max-w-xl w-full mx-auto '>
         <Button ClickHandler={handleSubmit} text={authenticating ? 'Submitting' :"Submit"} full />
      </div>
      <p className='text-center'>{isRegister ? 'Already have an account ' : 'Don\'t have an account?'} <button onClick={()=>setIsRegister(!isRegister)}  className='text-indigo-600'>{isRegister ? 'Sign in' : 'Sign Up'}</button></p>
      
     
      
    </div>
  )
}
