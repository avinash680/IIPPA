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

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
           <Route path="/membership" element={<Membership />} />
            <Route path="/news-events" element={<News_Events />} />
             <Route path="/programs" element={<Programs />} />
             <Route path="/payment" element={<Payment />} />
             <Route path="/resources" element={<Resources/>} />
              <Route path="/contact" element={<Contact/>} />


         
        </Routes> 
      </main>
      <Footer />

    
    </>
  );
}

export default App;