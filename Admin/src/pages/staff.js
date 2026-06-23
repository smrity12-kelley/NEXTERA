import Axios from "axios";
import React, { useEffect, useState } from "react";

function Staff (){

  const [view, setview] = useState([]);
  useEffect(()=>{
    Axios.get('http://localhost:1337/api/fetchstaff' ).then((response)=>{
      setview(response.data);
    });
  },[])


  const [sid, setsid] = useState(null);
  function Block(sid){
       setsid(sid);
       //alert(sid);
   }
   const removeuser=(sid)=>{
alert(sid);
    Axios.post('http://localhost:1337/api/remstaff', 
    {sid:sid}).then((response)=>{
  
      alert("Blocked staff Successfully.");
  window.location= '/staff'
    });
   }


   const unblockuser =(sid)=>{
    alert(sid);
    Axios.post('http://localhost:1337/api/unbstaff', 
    {sid:sid}).then((response)=>{
  
      alert("UnBlocked staff Successfully.");
  window.location= '/staff'
    });
   }
    return(
        <>

<div class="main-panel">        
        <div class="content-wrapper">
          <div class="page-header">
            <h3 class="page-title">
                  Details of Staff
            </h3>
            </div>
<div class="row">
            <div class="col-md-12 ">
              <div class="card">
                <div class="card-body">
        
                <table class="table table-striped" style={{marginTop: "0px",width:"91%"}}>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      <th scope="col" style={{color:"white"}}>Staff Name</th>
      <th scope="col" style={{color:"white"}}>Staff Email</th>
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
      <td>{val.s_name}</td>
      <td>{val.staff_mail}</td>
      <td>{val.staff_mobile}</td>
      <td>{val.address	}</td>
      <td>
      {val.staff_status==1 ?
       <>
       Unblocked
       </>
       :
       <>
       Blocked
       </>
      }</td>

      
      {/* <td>{val.staff_status}</td> */}
	    <td>	

        {val.staff_status==1 ?
        <>
   <button  onClick={()=>Block(val.sid)}  class="btn btn-outline-secondary"   data-target="#exampleModal" data-toggle="modal" >
                          <i  class="fas fa-cancel text-danger" > Block  </i>      </button>   

        </>
:
<>
<button  onClick={()=>Block(val.sid)}  class="btn btn-outline-secondary"   data-target="#exampleModal1" data-toggle="modal" >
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

<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Block Staff</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>Are You sure to Block this staff</h4>

                       
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onClick={()=>removeuser(sid)}>Block</button>
      </div>
    </div>
  </div>
</div>



<div class="modal fade" id="exampleModal1" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Block Staff</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>Are you sure to Unblock this staff</h4>

                       
      </div>
      <div class="modal-footer">
        <button type="button"  class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onClick={()=>unblockuser(sid)}>Unblock</button>
      </div>
    </div>
  </div>
</div>
  
        </>
    )
}export default Staff