import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WarriorSelect from './pages/WarriorSelect.jsx';
import Chat from './pages/Chat.jsx';
import Landing from './pages/Landing.jsx'; 
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import History from './pages/History.jsx';
import Quiz from './pages/Quiz';
import First from './pages/First.jsx'
import Profile from './pages/Profile.jsx';
import MultiWarrior from './pages/MultiWarrior.jsx';



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
       <Route path ="/" element={<First/>}/>

        <Route path="/landing" element={<Landing />} />           
        <Route path="/select" element={<WarriorSelect />} /> 
        <Route path="/chat/:name" element={<Chat />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/history" element={<History />} />
        <Route path="/quiz/:warriorName" element={<Quiz />} />
        <Route path ="/first" element={<First/>}/>
        <Route path="/profile" element={<Profile />} />
        <Route path="/multiwarrior" element={<MultiWarrior />} />

        

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
export default main;