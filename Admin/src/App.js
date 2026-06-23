import React from 'react';
import './App.css';
import Header from './component/header';
import Sidebar from './component/sidebar';
import Home from './pages/home';
import Login from './pages/login';
import Category from './pages/category';
import Product from './pages/product';
import Allproduct from './pages/allproduct';
import Porders from './pages/porders';
import Manageuser from './pages/manageuser';
import Footer from './component/footer';
import Staff from './pages/staff';
import Addstaff from './pages/addstaff';
import Forgotpassword from './pages/forgotpassword';
import Manage_Order from './pages/manageorder';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  // Retrieve user data from session storage
  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data ? data.type : null;

  return (
    <>
      {role === 'Staff' || role === 'Admin' ? (
        <Router>
          <div className="container-scroller">
            <Header />
            <div className="container-fluid page-body-wrapper">
              <Sidebar />
              <Routes>
                {role === 'Admin' && ( 
                  <>
                    <Route exact path="/" element={<Home />} />
                    <Route exact path="/cat" element={<Category />} />
                    <Route exact path="/pdt" element={<Product />} />
                    <Route exact path="/allpdt" element={<Allproduct />} />
                    <Route exact path="/porders" element={<Porders />} />
                    <Route exact path="/users" element={<Manageuser />} />
                    <Route exact path='/staff' element={<Staff />} />
                    <Route exact path='/addstaff' element={<Addstaff />} />
                    <Route exact path='/manageorder' element={<Manage_Order />} />
                  </>
                )}
                {role === 'Staff' && (
                  <>
                    <Route exact path="/" element={<Home />} />
                    <Route exact path="/cat" element={<Category />} />
                    <Route exact path="/allpdt" element={<Allproduct />} />
                    <Route exact path="/users" element={<Manageuser />} />
                    <Route exact path='/staff' element={<Staff />} />
                    <Route exact path="/porders" element={<Porders />} />
                    <Route exact path='/manageorder' element={<Manage_Order />} />
                  </>
                )}
              </Routes>
            </div>
          </div>
          <Footer />
        </Router>
      ) : (
        <Router>
       
          <Routes>
          <Route exact path="/" element={<Login />} />
          <Route exact path="/forgotpassword" element={<Forgotpassword />} />
            </Routes>

        </Router>
      )}
    </>
  );
}

export default App;
