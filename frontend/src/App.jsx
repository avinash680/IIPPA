import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home/home';
import Navbar from './components/layout/Navbar';
import About from './pages/About/about';
import Footer from './components/layout/Footer'
import Membership from './pages/Membership/members';
import News_Events from './pages/News_Events/news_event';
import Resources from './pages/Resources/resource'
import Programs  from './pages/Programs/programs'
import Contact from  './pages/Contact/contact'
import Payment from './pages/Payment/payment'
import Register from './pages/Signup/register'
import Login from './pages/Signup/login'
import ProtectedRoute from "./routes/ProtectRoute";
import Member from "./pages/BecomMember/member"
import MemberSummery from "./pages/BecomMember/memberSummery";





function App() {
  
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
           <Route path="/membership" element={ <ProtectedRoute> <Membership /> </ProtectedRoute> }
/>           <Route path="/news-events" element={<News_Events />} />
             <Route path="/programs" element={<Programs />} />
             <Route path="/payment" element={<ProtectedRoute> <Payment /> </ProtectedRoute>} />
             <Route path="/resources" element={<Resources/>} />
              <Route path="/contact" element={<Contact/>} />
              <Route path="/membersummary " element={<MemberSummery/>} />
                <Route path="/member" element={<Member/>} />
               <Route path="/register" element={<Register/>} />
              
               <Route path='/login' element={<Login/>} />
        
        </Routes> 
      </main>
      <Footer />

    
    </>
  );
}

export default App;