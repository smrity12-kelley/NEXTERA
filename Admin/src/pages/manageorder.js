import React from 'react';
import Axios from 'axios';
import  { useEffect,useState} from "react";
import { useLocation } from 'react-router-dom';

function Manage_Order() {
const location = useLocation()
let oid= location.state.odrid
let uid= location.state.uid

  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data.type;

	const[view,setview]=useState([]);
  const[amount,setamount]=useState([]);
  const[status,setstatus]=useState([]);
  const[ordidd,setodrid]=useState([]);
  const[setunme,setname]=useState([]);
	 useEffect(()=>{
		 Axios.get('http://localhost:1337/api/getodrdets',{params:{oid:oid,uid:uid}} ).then((response)=>{
		//  console.log(response.data);
		 setview(response.data);
     setamount(response.data[0].payment_amount);
     setstatus(response.data[0].status)
     setodrid(response.data[0].order_id)
     setname (response.data[0].user_name)
		 });
 
   },[]);

   function remove(pid){


    Axios.post('http://localhost:1337/api/deleteprod', 
    
    {pid:pid}).then((response)=>{
      if(response.data.message)

      {
      
        alert(" Order Removed successfuly.")
        window.location="/porders"
      
      }
  
    });
    }


    function accept(pid){

      Axios.post('http://localhost:1337/api/accept_ord', 
      
      {pid:pid}).then((response)=>{
        if(response.data.message)
  
        {
        
         alert(" product Accepted successfuly.")
          window.location="/porders"
        
        }
    
      });
      }
      function reject(pid){


        Axios.post('http://localhost:1337/api/reject_ord', 
        
        {pid:pid}).then((response)=>{
          if(response.data.message)
    
          {
          
           alert(" product Rejected successfuly.")
            window.location="/porders"
          
          }
      
        });
        }

    

 const updatestatus=(ordidd)=>{  

  // alert(cname +  " " + pid + "" +  img );
}


const[list,setlist]=useState([]);

useEffect(()=>{

    Axios.get('http://localhost:1337/api/fetchcat').then((response)=>{
    setlist(response.data);
    });


},[]);




  return (
	<>
         {role === 'Admin' && ( 
          <>
          <table class="table table-striped" style={{marginTop: "70px", marginLeft: "20px"}}>
          <thead  >
    <tr>
  
      <th colspan="2" scope="col" style={{backgroundColor:"transparent",color:"black"}}>UserName:{setunme}</th>
      
     
      <th scope="col"  style={{backgroundColor:"transparent",color:"black"}}></th>
      <th colspan="2" scope="col"  style={{backgroundColor:"transparent",color:"black"}}>Order Id: {ordidd}</th>
      </tr>
      </thead>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      {/* <th scope="col" style={{color:"white"}}>User Name</th> */}
      <th scope="col" style={{color:"white"}}>Product Name</th>
      <th scope="col" style={{color:"white"}}>Unit Price</th>
      <th scope="col" style={{color:"white"}}>Qty</th>
      <th scope="col" style={{color:"white"}}> Amount</th>
      
    
      {/* <th scope="col" style={{color:"white"}}>Sub-Image-2</th>
	  <th scope="col" style={{color:"white",width:"10 0px"}}>Price</th>
    <th scope="col" style={{color:"white",width:"80px"}}>Colour</th>
	  <th scope="col" style={{color:"white", width:"120px",height:"63px",display:"flex"}}>Action</th> */}
    </tr>
  </thead>
 
		
  <tbody>

  {view.map((val, index) => { 
        return(
   <>
    <tr>
      <th scope="row">{index+1}.</th>
      {/* <td>{val.user_name}</td> */}
      <td>{val.p_name}</td>
    <td>&#x24;{val.p_price}</td>
        <td>{val.qty}</td>
      <td>&#x24;{val.p_price * val.qty}</td>

	    {/* <td> <img src={"http://localhost:1337/public/"+val.p_image}  height="300" width="300"/></td> 
      <td> <img src={"http://localhost:1337/public/"+val.p_image2}  height="300" width="300"/></td> 
	    <td> <img src={"http://localhost:1337/public/"+val.p_image3}  height="300" width="300"/></td>  */}

      {/* <td> {  val.status == 0  ?
        ( <td>	<label class="badge badge-warning  badge-pill"   >Panding</label></td>
        ): val.status==1 ?(
          <td>	<label class="badge badge-success badge-pill">Accepted</label></td>
        ):val.status ==2?(
          <td>	<label class="badge badge-danger badge-pill">Reject</label></td>
        ):null
        }</td> */}
      {/* <td>{val.p_colour}</td> */}
      
	    {/* <td >	
      <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> Edititem(val.p_id, val.p_name, val.p_discription, val.category, val.cat_name, val.p_image, val.p_image2, val.p_image3, val.p_price, val.p_colour)}>
	      <i class="fa fa-solid fa-pen"></i> </button>
	&nbsp;			
		<button onClick={()=>remove(val.p_id)}  class="btn btn-outline-secondary btn-rounded btn-icon">
                          <i  class="fas fa-trash text-success"></i>     </button>                     
                       </td>     */}
    </tr>
  
   
   
	</>  
            )})
}


  </tbody>
  <tbody>
  <tr style={{backgroundColor:"#d4b78eb0"}}>
 
      <th scope="col" ></th>
      <th colspan="2" scope="col" style={{width:"200px"}}>Total Amount: &#x24;{amount}</th>
      
    
      <th scope="col" >
         {  status == 0  ?
        ( 	<label class="badge badge-warning  badge-pill" style={{position:"relative", top:"7px", color:"black;",fontWeight:"500"}}   >Panding</label>
        ): status==1 ?(
          	<label class="badge badge-success badge-pill" style={{position:"relative", top:"7px"}}>Accepted</label>
        ):status ==2?(
          	<label class="badge badge-danger badge-pill" style={{position:"relative", top:"7px"}}>Reject</label>
        ):null
        }</th>
      <th  style={{width:"14%"}} >	
      <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> updatestatus(ordidd)}>
	      <i class="fa fa-solid fa-pen"></i> </button>
	&nbsp;			
		<button onClick={()=>remove(ordidd)} class="btn btn-primary btn-rounded btn-icon">
                          <i  class="fas fa-solid fa-trash"></i>     </button>                     
                       </th>     
      </tr>
      </tbody>
    
</table>
          </>
          )}
          :
          {role === 'Staff' && ( 
        <>
        <table class="table table-striped" style={{marginTop: "70px", marginLeft: "20px"}}>
        <thead  >
  <tr>

    <th colspan="2" scope="col" style={{backgroundColor:"transparent",color:"black"}}>UserName:{setunme}</th>
    
   
    <th scope="col"  style={{backgroundColor:"transparent",color:"black"}}></th>
    <th colspan="2" scope="col"  style={{backgroundColor:"transparent",color:"black"}}>Order Id: {ordidd}</th>
    </tr>
    </thead>
<thead>
  <tr>
    <th scope="col" style={{color:"white"}}>#</th>
    {/* <th scope="col" style={{color:"white"}}>User Name</th> */}
    <th scope="col" style={{color:"white"}}>Product Name</th>
    <th scope="col" style={{color:"white"}}>Unit Price</th>
    <th scope="col" style={{color:"white"}}>Qty</th>
    <th scope="col" style={{color:"white"}}> Amount</th>
    
  
    {/* <th scope="col" style={{color:"white"}}>Sub-Image-2</th>
  <th scope="col" style={{color:"white",width:"10 0px"}}>Price</th>
  <th scope="col" style={{color:"white",width:"80px"}}>Colour</th>
  <th scope="col" style={{color:"white", width:"120px",height:"63px",display:"flex"}}>Action</th> */}
  </tr>
</thead>

  
<tbody>

{view.map((val, index) => { 
      return(
 <>
  <tr>
    <th scope="row">{index+1}.</th>
    {/* <td>{val.user_name}</td> */}
    <td>{val.p_name}</td>
  <td>&#x24;{val.p_price}</td>
      <td>{val.qty}</td>
    <td>&#x24;{val.p_price * val.qty}</td>

    {/* <td> <img src={"http://localhost:1337/public/"+val.p_image}  height="300" width="300"/></td> 
    <td> <img src={"http://localhost:1337/public/"+val.p_image2}  height="300" width="300"/></td> 
    <td> <img src={"http://localhost:1337/public/"+val.p_image3}  height="300" width="300"/></td>  */}

    {/* <td> {  val.status == 0  ?
      ( <td>	<label class="badge badge-warning  badge-pill"   >Panding</label></td>
      ): val.status==1 ?(
        <td>	<label class="badge badge-success badge-pill">Accepted</label></td>
      ):val.status ==2?(
        <td>	<label class="badge badge-danger badge-pill">Reject</label></td>
      ):null
      }</td> */}
    {/* <td>{val.p_colour}</td> */}
    
    {/* <td >	
    <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> Edititem(val.p_id, val.p_name, val.p_discription, val.category, val.cat_name, val.p_image, val.p_image2, val.p_image3, val.p_price, val.p_colour)}>
      <i class="fa fa-solid fa-pen"></i> </button>
&nbsp;			
  <button onClick={()=>remove(val.p_id)}  class="btn btn-outline-secondary btn-rounded btn-icon">
                        <i  class="fas fa-trash text-success"></i>     </button>                     
                     </td>     */}
  </tr>

 
 
</>  
          )})
}


</tbody>
<tbody>
<tr style={{backgroundColor:"#d4b78eb0"}}>

    <th scope="col" ></th>
    <th scope="col" style={{width:"200px"}}>Total Amount:</th>
    <th scope="col" ><i class="fa fa-solid fa-indian-rupee-sign"></i> {amount}</th>
  
    <th scope="col" >
       {  status == 0  ?
      ( 	<label class="badge badge-warning  badge-pill" style={{position:"relative", top:"7px", color:"black;",fontWeight:"500"}}   >Panding</label>
      ): 7==1 ?(
          <label class="badge badge-success badge-pill" style={{position:"relative", top:"7px"}}>Accepted</label>
      ):status ==2?(
          <label class="badge badge-danger badge-pill" style={{position:"relative", top:"7px"}}>Reject</label>
      ):null
      }</th>
    <th  style={{width:"14%"}} >	
    <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> updatestatus(ordidd)}>
      <i class="fa fa-solid fa-pen"></i> </button>
&nbsp;			
  <button onClick={()=>remove(ordidd)} class="btn btn-primary btn-rounded btn-icon">
                        <i  class="fas fa-solid fa-trash"></i>     </button>                     
                     </th>     
    </tr>
    </tbody>
  
</table>
        </>
          )}


<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Order Status</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h5>Are You sure Want To Accept This Order? </h5>
      
      </div>
      <div class="modal-footer">
       
        <button type="button" class="btn btn-success" data-dismiss="modal" onClick={()=>accept(ordidd)}>Accept</button>
        <button type="button" class="btn btn-danger" data-dismiss="modal" onClick={()=>reject(ordidd)}>Reject</button>
      </div>
    </div>
  </div>
</div>

	</>
  )
}

export default Manage_Order;
