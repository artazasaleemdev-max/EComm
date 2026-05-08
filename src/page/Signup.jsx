import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [formData,setFormData] = useState({username: "", email:"",password:""})
  const register = useStore((state)=>state.register)
  const navigate = useNavigate()

  function handleChange(e){
    const {name,value} = e.target
    setFormData((prev)=>({...prev, [name]:value}))
  }

  async function handleSubmit(e){
    e.preventDefault();
    const res = await register(formData)
    if(res.success){
      toast.success(res.message);
      navigate("/login")
    } else {
      toast.error(res.message);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-neutral-950">
      <div className="w-full max-w-md p-8 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl mx-4">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white">
            Create a new account
          </h1>
          <p className="text-neutral-400 text-sm mt-1">Enter your credentials to create your account</p>
        </div>

        <form className="space-y-5" autoComplete="off" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-neutral-300">username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder:text-neutral-500 focus:outline-none focus:border-purple-500 transition-colors"
              autoComplete="nope"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-neutral-300">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder:text-neutral-500 focus:outline-none focus:border-purple-500 transition-colors"
              autoComplete="nope"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-neutral-300">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder:text-neutral-500 focus:outline-none focus:border-purple-500 transition-colors"
              autoComplete="new-password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200 mt-2 cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-neutral-500">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-500 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;