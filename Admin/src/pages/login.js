import React from 'react';
import Axios from 'axios';

function Login() {
  const currentYear = new Date().getFullYear();
 var verifylogin =()=>{
      var type =document.getElementById('type').value;
      var email = document.getElementById('email').value;
      var password = document.getElementById('password').value;
    if(type==1){
      alert("Select Proper Role!!");
    }
  
  Axios.post('http://localhost:1337/api/owner',
  {email:email,password:password,type:type}).then((response)=>{
  if(response.data.message)
  {
  alert(response.data.message)
  }
  else{
  
      let obj={email:email,password:password,type:type}
      sessionStorage.setItem('Admin',JSON.stringify(obj));
      alert('Login Sucessfully');
      window.location="/"
      } 
  })
 };
  return (
    <>
  <div class="container-scroller">
    <div class="container-fluid page-body-wrapper full-page-wrapper">
      <div class="content-wrapper d-flex align-items-stretch auth auth-img-bg">
        <div class="row flex-grow">
          <div class="col-lg-6 d-flex align-items-center justify-content-center">
            <div class="auth-form-transparent text-left p-3">
            <form class="pt-3" onSubmit={verifylogin}>

            




<br/><br/>
              <h4>Login Please...</h4>
              
                <div class="form-group">
                  <label for="exampleInputEmail">Username</label>
                  <div class="input-group">
                    <div class="input-group-prepend bg-transparent">
                      <span class="input-group-text bg-transparent border-right-0">
                        <i class="fa fa-user text-primary"></i>
                      </span>
                    </div>
                    <input type="email" class="form-control form-control-lg border-left-0" id="email" required placeholder="Username"/>
                  </div>
                </div>
                <div class="form-group">
                  <label for="exampleInputPassword">Password</label>
                  <div class="input-group">
                    <div class="input-group-prepend bg-transparent">
                      <span class="input-group-text bg-transparent border-right-0">
                        <i class="fa fa-lock text-primary"></i>
                      </span>
                    </div>
                    <input type="password" class="form-control form-control-lg border-left-0" id="password" required placeholder="Password"/>                        
                  </div>
                </div>
                <div className="forms-sample">
                    <div className="form-group">
                      <label><h3>Select Your Role</h3></label>
                      <select name="type" id="type" className="form-control" style={{border:"2px solid black",backgroundColor:"transparent"}} required>
                      <option value="1">Select Role</option>
                        <option value="Staff">Staff</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </div>
            </div>
                <div class="my-2 d-flex justify-content-between align-items-center">
                  
                  <a href="/forgotpassword" class="auth-link text-black">Forgot password?</a>
                </div>
                <div class="my-3">
                  <button class="btn btn-block btn-primary btn-lg font-weight-medium auth-form-btn" type='submit' >LOGIN</button>
                </div>
              </form>
            </div>
          </div>
          <div class="col-lg-6 login-half-bg d-flex flex-row">
            <p class="text-white font-weight-medium text-center flex-grow align-self-end">{currentYear} EraNext.</p>
          </div>
        </div>
      </div>
    
    </div>
  
  </div>



    </>
 
 );
}

export default Login;
