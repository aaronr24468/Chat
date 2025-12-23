import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, useNavigate } from 'react-router'
import { LoginComponent } from './login/Login'
import { ChatComponent } from './chat/Chat'
import { RegisterUser } from './register/register'
import { ProfileSettings } from './settings/settings'

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  
  useEffect(() =>{
    if(token != undefined){
      navigate('/chat')
    }else{
      navigate('/login')
    }
  },[])
  
  return (
    <>
     <Routes>
        <Route path='/login' element={<LoginComponent />}/>
        <Route path='/register' element={<RegisterUser />}/>
        <Route path='/chat' element={<ChatComponent />}/>
        <Route path='/settings' element={<ProfileSettings />}/>
     </Routes>
    </>
  )
}

export default App
