import React from "react";
import { useState, useEffect } from "react";
import Axios from "axios";
function Manageuser(){

  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data.type ;

    const[view,setview]=useState([]);

	 useEffect(()=>{
		 Axios.get('http://localhost:1337/api/fetchuser' ).then((response)=>{
		 console.log(response.data);
		 setview(response.data);
		 });
 
   },[]);

   const [uid, setuid] = useState(null);
   function Block(uid){
        setuid(uid);
    }

   const removeuser=(uid)=>{
    
    Axios.post('http://localhost:1337/api/remuser', 
    {uid:uid}).then((response)=>{
  
      alert("Blocked user Successfully.");
  window.location= '/users'
    });
   }

   const unblockuser=(uid)=>{
   
    Axios.post('http://localhost:1337/api/unblockuser', 
    {uid:uid}).then((response)=>{
  
      alert("Unblocked user Successfully.");
  window.location= '/users'
    });
   }



    return(
        <>

{role === 'Admin' && ( 
          <>
          <div class="main-panel">        
        <div class="content-wrapper">
          <div class="page-header">
            <h3 class="page-title">
               User's Details
            </h3>
            </div>
<div class="row">
            <div class="col-md-12 ">
              <div class="card">
                <div class="card-body">
                <table class="table table-striped" style={{marginTop: "0px", width:"92%"}}>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      <th scope="col" style={{color:"white"}}>User Name</th>
      <th scope="col" style={{color:"white"}}>User Email</th>
      <th scope="col" style={{color:"white"}}>Mobile</th>
      <th scope="col" style={{color:"white"}}>Address</th>
      <th scope="col" style={{color:"white"}}>Status</th>
	  <th scope="col" style={{color:"white", width:"120px"}}>Action</th>
    </tr>
  </thead>
 
		
  <tbody>
  {view.map((val, index) => { 
        return(
   <>
    <tr>
      <th scope="row">{index+1}</th>
      <td>{val.user_name}</td>
      <td>{val.user_email}</td>
      <td>{val.user_number}</td>
      <td>{val.user_address}</td>
      <td>{val.user_status==1 ?
       <>
       Unblocked
       </>
       :
       <>
       Blocked
       </>
      }</td>
	    <td>		
        {val.user_status==1 ?
        <>
            

                          <button  onClick={()=>Block(val.user_id)}  class="btn btn-outline-secondary"   data-target="#exampleModal1" data-toggle="modal" >
                          <i  class="fas fa-cancel text-danger" > Block </i>      </button>
        </>
        :
        <>
                <button  onClick={()=>Block(val.user_id)}  class="btn btn-outline-secondary"   data-target="#exampleModal" data-toggle="modal" >
                          <i  class="fas fa-cancel text-success" > UnBlock  </i>      </button>  
        </>

        }	
                                               
      </td>    
    </tr>

	</>  
            )})
}
  

  </tbody>

  
</table>


                  </div></div></div></div></div></div>
          </>
          )}
          :
          {role === 'Staff' && ( 
          <>
          <div class="main-panel">        
        <div class="content-wrapper">
          <div class="page-header">
            <h3 class="page-title">
               User's Details
            </h3>
            </div>
<div class="row">
            <div class="col-md-12 ">
              <div class="card">
                <div class="card-body">
                <table class="table table-striped" style={{marginTop: "0px", width:"92%"}}>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      <th scope="col" style={{color:"white"}}>User Name</th>
      <th scope="col" style={{color:"white"}}>User Email</th>
      <th scope="col" style={{color:"white"}}>Mobile</th>
      <th scope="col" style={{color:"white"}}>Address</th>
      {/* <th scope="col" style={{color:"white"}}>Status</th> */}
    </tr>
  </thead>
 
		
  <tbody>
  {view.map((val, index) => { 
        return(
   <>
    <tr>
      <th scope="row">{index+1}</th>
      <td>{val.user_name}</td>
      <td>{val.user_email}</td>
      <td>{val.user_number}</td>
      <td>{val.user_address}</td>
      {/* <td>{val.user_status}</td> */}
    </tr>

	</>  
            )})
}
  

  </tbody>

  
</table>


                  </div></div></div></div></div></div>
          </>
          )}




<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Block User</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>Are you sure to Block this user</h4>

                       
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onClick={()=>removeuser(uid)}>Block</button>
      </div>
    </div>
  </div>
</div>


<div class="modal fade" id="exampleModal1" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Unblock User</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>Are you sure to Unblock this user</h4>

              
      </div>
      <div class="modal-footer">
        <button type="button"  class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger"onClick={()=>unblockuser(uid)}>Unblock</button>
      </div>
    </div>
  </div>
</div>
        </>
    )
}export default Manageuser