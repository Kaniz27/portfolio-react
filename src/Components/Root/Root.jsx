import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import ScrollToTop from '../ScrollToTop';

const Root = () => {
    return (
        <div>
          <Header></Header>
          <ScrollToTop></ScrollToTop> 
          <Outlet></Outlet> 
          <Footer></Footer>
        </div>
    );
};

export default Root;