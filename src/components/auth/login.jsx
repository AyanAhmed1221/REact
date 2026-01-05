import React, { useState } from 'react'
import { supabase } from '../../App';

function Login() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const login=async ()=> {
        const { user, session, error } = await supabase.auth.signIn({
        email: email,
        password: password,
    })
    if(error){
        console.log(error);
        return
    }
    return user
    }
  return (
    <div>
    <input type="email" onChange={(e)=>setEmail(e.target.value)}/>
    <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
    <button onClick={login} >SignUp</button>
    </div>
  )
}

export default Login