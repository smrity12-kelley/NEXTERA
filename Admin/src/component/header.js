import axios from 'axios';
import React, { useEffect,useState } from 'react';
import { useRef } from 'react';
function Header()
{

  const[prod,setprodt]=useState([]);
  const[staff,setcatt]=useState([]);
  const[user,setstaff]=useState([]);

  useEffect(()=>{
    axios.get('http://localhost:1337/api/fetchstaffdd' ).then((response)=>{

    setstaff(response.data.map(item => item.us));
    });
    axios.get('http://localhost:1337/api/fetchcatss' ).then((response)=>{
      setcatt(response.data.map(item => item.st));
    });
    axios.get('http://localhost:1337/api/fetchprodss' ).then((response)=>{
      setprodt(response.data);
      setcatt(response.data.map(item => item.st));
    });
  },[])


  function logout(){
	sessionStorage.clear();
	window.location="/";	
	}
	
 



return(
<>

<nav class="navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row default-layout-navbar">
<div class="text-center navbar-brand-wrapper d-flex align-items-center justify-content-center">
        {/* <a class="navbar-brand brand-logo" href="index-2.html"><img src="./adm/images/logo.svg" alt="logo"/></a> */}
        <a class="navbar-brand brand-logo" href="/" style={{fontFamily:"cursive", fontWeight:"bold"}}>EraNext</a>
        <a class="navbar-brand brand-logo-mini" href="index-2.html"><img src="./adm/images/logo-mini.svg" alt="logo"/></a>
      </div>
<div class="navbar-menu-wrapper d-flex align-items-stretch">
<button class="navbar-toggler navbar-toggler align-self-center" type="button" data-toggle="minimize">
  <span class="fas fa-bars"></span>
</button>
<ul class="navbar-nav">
  <li class="nav-item nav-search d-none d-md-flex">
    <div class="nav-link">
      <div class="input-group">
        <div class="input-group-prepend">
          <span class="input-group-text">
            <i class="fas fa-search"></i>
          </span>
        </div>
        <input type="text" class="form-control" placeholder="Search" aria-label="Search"/>
      </div>
    </div>
  </li>
</ul>
<ul class="navbar-nav navbar-nav-right">
<button type="button" class="btn btn-primary mr-2"  onClick={logout}>Logout</button>
</ul>
</div>
</nav>
  



</>

);




}
export default Header;