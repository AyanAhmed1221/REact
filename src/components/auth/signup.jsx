import React, { useState } from 'react'
import { supabase } from '../../App'

function Signup() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const  su=async ()=> {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        
        })
        if(error){
            console.log(error);
            return
        }  
        return data
    }
  return (
    <div>
        <input type="email" onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={su} >SignUp</button>
    </div>
  )
}

export default Signup