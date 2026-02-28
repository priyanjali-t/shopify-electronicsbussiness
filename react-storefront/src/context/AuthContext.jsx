import { createContext, useContext, useEffect, useState } from 'react'
const KEY = 'rf_user_v1'
const Ctx = createContext(null)
export function AuthProvider({children}){
  const [user, setUser] = useState(()=> { try{ return JSON.parse(localStorage.getItem(KEY)) } catch{ return null } })
  useEffect(()=> { localStorage.setItem(KEY, JSON.stringify(user)) }, [user])
  const login = ({email})=> setUser({ id: cryptoRandom(), name: email.split('@')[0], email })
  const signup = ({name,email})=> setUser({ id: cryptoRandom(), name, email })
  const logout = ()=> setUser(null)
  return <Ctx.Provider value={{user, login, signup, logout}}>{children}</Ctx.Provider>
}
export const useAuth = ()=> useContext(Ctx)
function cryptoRandom(){ try{ return crypto.randomUUID() } catch{ return 'id-'+Math.random().toString(36).slice(2) } }
