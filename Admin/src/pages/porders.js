import React from 'react';
import Axios from 'axios';
import  { useEffect,useState} from "react";
import { Link } from 'react-router-dom';
function Orders() {

  const[view,setview]=useState([]);

  useEffect(()=>{
  
    Axios.get('http://localhost:1337/api/getorderad' ).then((response)=>{
    console.log(response.data);
    setview(response.data);

    });

  },[]);
  const[oid,setid]=useState([]);
function status(oid){
 
setid(oid)

}

function totall(){
  {view.map((val,index) => {
return(
<>

</>
)
  })}
}
function accept(){

}
function reject(){
  
}

  return (
    <>
          <div className="main-panel">
      <div className="content-wrapper">

        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">        
              <div className="page-header"><h4>Order Table</h4>
        </div>

  <table class="table table-striped" style={{width:"90%"}}> 
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Order ID</th>
      <th scope="col">Quantity</th>
      <th scope="col">Price</th>
	 
	  <th scope="col">when Ordered</th>
    <th scope="col">Action</th>
    <th scope="col">Status</th>
    </tr>
  </thead>
 
		
  <tbody>

  {view.map((val,index) => (
    <>
      <tr>
        <th scope="row" key={index}>{index + 1}</th>
        <td>{val.order_id}</td>
        <td>{val.qty_count}</td>
        <td> &#x24;{val.payment_amount}</td>
        <td>	{new Date(val.when_oredered).toLocaleDateString('en-US')}</td>

        <td> 
        <Link to="/manageorder" state={{odrid:val.order_id ,uid:val.user_id}}><button type="button"  class="btn btn-primary btn-rounded btn-icon" >
	      <i class="fa fa-solid fa-eye"></i> </button>
          
          
         </Link></td>
        

        {  val.status == 0  ?
        ( <td>	<label class="badge badge-warning  badge-pill"    >Panding</label></td>
        ): val.status==1 ?(
          <td>	<label class="badge badge-success badge-pill">Accepted</label></td>
        ):val.status ==2?(
          <td>	<label class="badge badge-danger badge-pill">Reject</label></td>
        ):null
        }
       
       
       
      </tr>

    </>
  ))
}
  

  </tbody>
</table>
</div></div></div></div></div>
<div class="modal fade" id="exampleCatModel" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Remove Category</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>Are You Sure</h4>
      </div>
      <div class="modal-footer">
        <button type="button" onClick={()=>accept(oid)} class="btn btn-secondary" data-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary" onClick={()=>reject(oid)}>Yes</button>
      </div>
    </div>
  </div>
</div>
</div>
	</>
  )
}


export default Orders;
