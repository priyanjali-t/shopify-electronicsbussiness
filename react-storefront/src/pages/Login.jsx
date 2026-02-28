import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  function submit(e){
    e.preventDefault()
    if(!/^[^@]+@[^@]+\.[^@]+$/.test(email)) return setErr('Invalid email')
    if(password.length<4) return setErr('Min 4 characters')
    login({ email })
    nav('/')
  }
  return (
    <form onSubmit={submit} className="max-w-lg mx-auto space-y-3 border border-bd rounded-r p-4 bg-surf">
      <h1 className="text-xl font-semibold">Login</h1>
      <div><label className="text-sm text-muted">Email</label><input className="input w-full" value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><label className="text-sm text-muted">Password</label><input className="input w-full" value={password} onChange={e=>setPassword(e.target.value)} type="password" /></div>
      {err && <div className="text-red-300 text-sm">{err}</div>}
      <button className="btn">Sign In</button>
      <p className="text-muted text-sm">New? <Link to="/signup" className="underline">Create account</Link></p>
    </form>
  )
}
