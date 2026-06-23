import React from 'react';
function Sidebar()
{

  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data ? data.type : null;

return(
<>
{role === 'Staff' || role === 'Admin' ? (
<nav class="sidebar sidebar-offcanvas" id="sidebar">
        <ul class="nav">
          <li class="nav-item nav-profile">
            <div class="nav-link">
              <div class="profile-image">
                <a href='/'><img src="./adm/images/faces/user.png" alt="image"/></a>
              </div>
              <div class="profile-name">
                <p class="name">
                  Welcome 
                </p>
                <p class="designation">
                {role}
                </p>
              </div>
            </div>
          </li>

          {role === 'Admin' && ( 
          <>
          
          <li class="nav-item">
            <a class="nav-link" href="/">
              <i class="fa fa-home menu-icon"></i>
              <span class="menu-title">Dashboard</span>
            </a>
          </li>
       
          <li class="nav-item d-none d-lg-block">
          <a class="nav-link" href="/addstaff">
              <i class="fas fa-add menu-icon"></i>
              <span class="menu-title">Add Staff</span>
            </a>
          
          </li>


          <li class="nav-item d-none d-lg-block">
          <a class="nav-link" href="/staff">
              <i class="fas fa-users menu-icon"></i>
              <span class="menu-title">Manage Staff</span>
            </a>
          
          </li>

          <li class="nav-item d-none d-lg-block">
          <a class="nav-link" href="/users">
              <i class="fas fa-users menu-icon"></i>
              <span class="menu-title">Manage Customer</span>
            </a>
          
          </li>
         
            
          <li class="nav-item">
            <a class="nav-link" href="/cat">
              <i class="fas fa-box menu-icon"></i>
              <span class="menu-title">Category</span>
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/pdt">
              <i class="fas fa-add menu-icon"></i>
              <span class="menu-title"> Create Product</span>
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/allpdt">
              <i class="fas fa-table menu-icon"></i>
              <span class="menu-title"> All Products</span>
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/porders">
              <i class="fas fa-bell menu-icon"></i>
              <span class="menu-title">Orders</span>
            </a>
          </li>
          </>
          )}
          :
          {role === 'Staff' && ( 
          <>
          <li class="nav-item">
            <a class="nav-link" href="/">
              <i class="fa fa-home menu-icon"></i>
              <span class="menu-title">Dashboard</span>
            </a>
          </li>
          
          <li class="nav-item d-none d-lg-block">
          <a class="nav-link" href="/users">
              <i class="fas fa-users menu-icon"></i>
              <span class="menu-title">Manage Customer</span>
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/cat">
              <i class="fas fa-box menu-icon"></i>
              <span class="menu-title">Category</span>
            </a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="/allpdt">
              <i class="fas fa-table menu-icon"></i>
              <span class="menu-title"> All Products</span>
            </a>
          </li>
    
    
          <li class="nav-item">
            <a class="nav-link" href="/porders">
              <i class="fas fa-bell menu-icon"></i>
              <span class="menu-title">Orders</span>
            </a>
          </li>
          </>
          )}
       </ul>
 </nav>
      ):(<div></div>) }


</>

);



}
export default Sidebar;