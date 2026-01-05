import logo from './logo.svg';
import { BrowserRouter , Routes , Route} from "react-router-dom"
import Signup from './components/auth/signup';
import { useRef } from "react";
import { useState } from 'react';
import './App.css';
import { createClient } from "@supabase/supabase-js";
import Login from './components/auth/login';
export const supabase = createClient("https://ppqubclcrdmsuliatopk.supabase.co", "sb_publishable_eILeP78xR4H0c-5tunjwdA_2P-cEXW3");

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
        <BrowserRouter>
        <Routes>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
        </BrowserRouter>
    </>
  );
}

export default App;
