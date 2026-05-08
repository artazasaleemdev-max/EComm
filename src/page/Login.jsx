import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { toast } from 'sonner';

function Login() {
  const navigate = useNavigate()
  const [formData,setFormData] = useState({email:"",password:""})
  const login = useStore((state)=>state.login)

  const handleChange = (e)=>{
    const {name,value} = e.target
    setFormData((prev)=>({...prev, [name]:value}))
  }

  async function handleSubmit(e){
    e.preventDefault();
    const res = await login(formData)
    
    if(res.success){
      toast.success(res.message);
      navigate("/products")
    } else {
      toast.error(res.message);
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-neutral-950">
      <div className="w-full max-w-md p-8 bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl mx-4">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white">
            Welcome Back
          </h1>
          <p className="text-neutral-400 text-sm mt-1">Enter your credentials to access your account</p>
        </div>

        <form className="space-y-5" autoComplete="off" onSubmit={handleSubmit}>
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
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-neutral-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-purple-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;