import React from 'react';
import Axios from "axios";

function Forgotpassword() {

    var verifylogin =()=>{
        var type =document.getElementById('type').value;
        var email = document.getElementById('email').value;
    
      // alert(type)
    
    Axios.post('http://localhost:1337/api/forgotadmin',
    {email:email,type:type}).then((response)=>{
    if(response.data.message)
    {
        alert(response.data.message)
  
    }
    else{
    
        alert("Password send on email successfully");
        window.location="/";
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
              

            <div className="forms-sample">
                    <div className="form-group">
                      <label><h3>Select Your Role</h3></label>
                      <select name="type" id="type" className="form-control" style={{border:"2px solid black",backgroundColor:"transparent"}}>
                      <option value="">select role</option>
                        <option value="Staff">Staff</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </div>
            </div>




<br/><br/>
              <h4>Enter Your Email...</h4>
              <form class="pt-3" >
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
               
                
                <div class="my-3">
                  <button class="btn btn-block btn-primary btn-lg font-weight-medium auth-form-btn" type='button' onClick={verifylogin}>LOGIN</button>
                </div>
              </form>
            </div>
          </div>
          <div class="col-lg-6 login-half-bg d-flex flex-row">
            <p class="text-white font-weight-medium text-center flex-grow align-self-end"> Lavishly Leathers..</p>
          </div>
        </div>
      </div>
    
    </div>
  
  </div>


    </>
  )
}

export default Forgotpassword;
