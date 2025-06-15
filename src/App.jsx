import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from './components/Footer/Footer';
import Testimonials from './components/Testimonials/Testimonials';

const App = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Testimonials />
      <Footer />
    </>
  );
};

export default App;