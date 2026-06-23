import React from 'react'
import Axios from 'axios';
import  { useEffect,useState} from "react";

function Addstaff() {

  const sentdataofstaff=()=>{
    let sname = document.getElementById('sname').value;
    // alert(sname);
    let smail = document.getElementById('smail').value;
    let mob = document.getElementById('mob').value;
    let add = document.getElementById('add').value;


    Axios.post("http://localhost:1337/api/insertstaff",{sname:sname, smail:smail, mob:mob, add:add}).then((response)=>{
      alert("Staff Created sucessfully...")
      window.location = "/addstaff";
    })

  }
  return (
    <>
      
      <div class="main-panel">        
        <div class="content-wrapper">
          <div class="page-header">
            <h3 class="page-title">
               Staff Form
            </h3>
            </div>
<div class="row">
            <div class="col-md-6 ">
              <div class="card">
                <div class="card-body">
                  <h4 class="card-title">Add Staff</h4>
                  
<form class="forms-sample" onSubmit={sentdataofstaff}>
     
                <div class="form-group" >
                      <label for="productname"><b>Staff Name</b></label>
                      <input type="text" class="form-control" id="sname" required  placeholder='Enter Name Of Staff'  />
                    </div>

                    <div class="form-group">
                      <label for="productname"><b>Staff Email</b></label>
                      <input type='email' class="form-control" id="smail" required  placeholder='Enter Email of staff' />
                    </div>
                    
                    <div class="form-group">
                      <label for="productprice"><b>Staff Mobile</b></label>
                      <input type="number" class="form-control" id="mob"  required placeholder='Enter Mobile number of staff '/>
                    </div>
                   
              
                    <div class="form-group">
                      <label for="productcolour"><b>Address</b></label>
                      <textarea type="textarea" required class="form-control" id="add" placeholder='Enter address' />
                    </div>

                    <div class="form-group">
                      <div class="form-check form-check-flat form-check-primary">
                        <label class="form-check-label">
                         
                        </label>
                      </div>
                    </div>
                    <center><button type="submit" class="btn btn-primary mr-2">Submit</button>
                    <button class="btn btn-light">Cancel</button></center>
                    
                  </form>
                  
                </div>
              </div>
            </div>
            </div>
            </div> 
      </div>
    
    </>
  )
}

export default Addstaff;
