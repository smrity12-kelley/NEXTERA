import React from 'react';
import Axios from 'axios';
import  { useEffect,useState} from "react";


function Allproduct() {

  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data.type;

	const[view,setview]=useState([]);

	 useEffect(()=>{
		 Axios.get('http://localhost:1337/api/get_proall' ).then((response)=>{
		//  console.log(response.data);
		 setview(response.data);
		 });
 
   },[]);

const [prodid,setprodid]=useState()
   const remove=(pid)=>{
    setprodid(pid);
   }
   function Deleteprod(pid){
    

    Axios.post('http://localhost:1337/api/removepro1', 
    
    {pid:pid}).then((response)=>{
      if(response.data.message)

      {
      
       alert("delete product successfuly.")
        window.location="/allpdt"
      
      }
  
    });
    }
  

    const [upload,setupload]=useState("");
    const [upload2,setupload2]=useState("");
    const [upload4,setupload4]=useState("");

 const [pid, setpid] = useState (null);
 const [name, setname] = useState (null);
 const [desc, setdesc] = useState (null);
 const [cat, setcat] =  useState(null);
//  const [cname, setcname] = useState (null);
 const [img, setpimg] = useState (null);
 const [img2, setimg2] = useState (null);
 const [img3, setimg3] = useState (null);
 const [prc, setprc] = useState (null);
 const [col, setcol] = useState(null);

 const Edititem=(pid, name, desc, cat, cname, pimg, pimg2, pimg3, prc, col)=>{  
  setpid(pid);
  setname(name);
  setdesc(desc);
  setcat(cname);
 setpimg(pimg)
 setimg2(pimg2);
 setimg3(pimg3);
  setprc(prc);
  setcol(col);
  // alert(cname +  " " + pid + "" +  img );
}

const saveedit = () => {
  var config = {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
  };

  // alert(pid + " " + prc + " " + prc);

  var data = new FormData();

  data.append('pid', pid);
  data.append('rpimage', upload);
  data.append('rpimage2', upload2);
  data.append('rpimage4', upload4);
  data.append('cat', cat);
  data.append('name', name);
  data.append('desc', desc);
  data.append('prc', prc);
  data.append('col', col);

  Axios.post("http://localhost:1337/api/edititemdetail", data, config)
    .then((response) => {
      alert("product changed");
      window.location="/allpdt"
    });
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
          <table class="table table-striped" style={{marginTop: "70px", marginLeft: "20px",     width: "80%"}}>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      <th scope="col" style={{color:"white"}}>Name</th>
      <th scope="col" style={{color:"white"}}>Details</th>
      <th scope="col" style={{color:"white"}}>Category</th>
      <th scope="col" style={{color:"white"}}>Sub-Category</th>
      <th scope="col" style={{color:"white"}}>Image</th>
      <th scope="col" style={{color:"white"}}>Sub-Image-1</th>
      <th scope="col" style={{color:"white"}}>Sub-Image-2</th>
	  <th scope="col" style={{color:"white",width:"10 0px"}}>Price</th>
    <th scope="col" style={{color:"white",width:"80px"}}>Colour</th>
	  <th scope="col" style={{color:"white", width:"120px",height:"63px",display:"flex"}}>Action</th>
    </tr>
  </thead>
 
		
  <tbody>

  {view.map((val, index) => { 
        return(
   <>
    <tr>
      <th scope="row">{index+1}.</th>
      <td>{val.p_name}</td>
      <td>{val.p_discription.substring(0, 100)}</td>
      <td>{val.category}</td>
      <td>{val.cat_name}</td>
	    <td> <img src={"http://localhost:1337/public/"+val.p_image}  height="300" width="300"/></td> 
      <td> <img src={"http://localhost:1337/public/"+val.p_image2}  height="300" width="300"/></td> 
	    <td> <img src={"http://localhost:1337/public/"+val.p_image3}  height="300" width="300"/></td> 

      <td>Rs.{val.p_price}</td>
      <td>{val.p_colour}</td>

	    <td >	
      {/* <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> Edititem(val.p_id, val.p_name, val.p_discription, val.category, val.cat_name, val.p_image, val.p_image2, val.p_image3, val.p_price, val.p_colour)}>
	      <i class="fa fa-solid fa-pen"></i> </button> */}
	&nbsp;			
		<button onClick={()=>remove(val.p_id)} data-target="#exampleCatModel" data-toggle="modal" class="btn btn-outline-secondary btn-rounded btn-icon">
                          <i  class="fas fa-trash text-success"></i>     </button>                     
                       </td>    
    </tr>

	</>  
            )})
}
  

  </tbody>

  
</table>
          </>
          )}
          :
          {role === 'Staff' && ( 
          <>
          <table class="table table-striped" style={{marginTop: "70px", marginLeft: "20px"}}>
  <thead>
    <tr>
      <th scope="col" style={{color:"white"}}>#</th>
      <th scope="col" style={{color:"white"}}>Name</th>
      <th scope="col" style={{color:"white"}}>Details</th>
      <th scope="col" style={{color:"white"}}>Category</th>
      <th scope="col" style={{color:"white"}}>Sub-Category</th>
      <th scope="col" style={{color:"white"}}>Image</th>
      <th scope="col" style={{color:"white"}}>Sub-Image-1</th>
      <th scope="col" style={{color:"white"}}>Sub-Image-2</th>
	  <th scope="col" style={{color:"white",width:"80px"}}>Price</th>
    <th scope="col" style={{color:"white",width:"80px"}}>Colour</th>
    </tr>
  </thead>
 
		
  <tbody>

  {view.map((val, index) => { 
        return(
   <>
    <tr>
      <th scope="row">{index+1}.</th>
      <td>{val.p_name}</td>
      <td><td>{val.p_discription.substring(0, 20)}</td></td>
      <td>{val.category}</td>
      <td>{val.cat_name}</td>
	    <td> <img src={"http://localhost:1337/public/"+val.p_image}  height="300" width="300"/></td> 
      <td> <img src={"http://localhost:1337/public/"+val.p_image2}  height="300" width="300"/></td> 
	    <td> <img src={"http://localhost:1337/public/"+val.p_image3}  height="300" width="300"/></td> 

      <td>Rs.{val.p_price}</td>
      <td>{val.p_colour}</td>  
    </tr>

	</>  
            )})
}
  

  </tbody>

  
</table>
          </>
          )}


<div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Edit Products</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h4>change Details</h4>
      <form class="forms-sample">
     
     {/* <div class="form-group">
     <label for="category"><b>Category </b></label>
     <select name="category" id="ctgr" class="form-control" onChange={(e) => setcat(e.target.value)}>         
                  {list.map((val)=>{
   
                   return( 
                       <option defaultValue={cat}>{val.cat_name}</option>
                       
                       )
                   })
                   }
   
                      </select>
                      </div> */}
                    
               
   
                   <div class="form-group">
                         <label for="productname"><b>Product Name</b></label>
                         <input type="text" class="form-control" id="pname" value={name} onChange={(e) => setname(e.target.value)} />                       </div>
   
                       <div class="form-group">
                         <label for="productname"><b>Product Description</b></label>
                         <textarea class="form-control" id="pdes" value={desc} onChange={(e) => setdesc(e.target.value)} />
                       </div>


                       <div class="form-group"> 
                        <label for="productimage"><b>Product Image</b></label>
                        <div style={{display:"flex", gap:"10px"}}>
                        <input type="file" class="form-control" id="productimage"  onChange={(e) => setupload(e.target.files[0])}/>
                      
                        <img src={"http://localhost:1337/public/"+ img}  height="80" width="80"/>
                        </div>
                        </div>

                        <div class="form-group"> 
                          <label for="productimage"><b>Product Image</b></label>
                          <div style={{display:"flex", gap:"10px"}}>
                          <input type="file" class="form-control" id="productimage2"  onChange={(e) => setupload2(e.target.files[0])}/>
                        
                          <img src={"http://localhost:1337/public/"+ img2}  height="80" width="80"/>
                          </div>
                        </div>

                        <div class="form-group"> 
                          <label for="productimage"><b>Product Image</b></label>
                          <div style={{display:"flex", gap:"10px"}}>
                          <input type="file" class="form-control" id="productimage3"  onChange={(e) => setupload4(e.target.files[0])}/>
                        
                          <img src={"http://localhost:1337/public/"+ img3}  height="80" width="80"/>
                          </div>
                        </div>

                       <div class="form-group">
                         <label for="productprice"><b>Product Price</b></label>
                         <input type="number" class="form-control" id="pprice" value={prc} onChange={(e) => setprc(e.target.value)} />
                       </div>
                      
                     
                       <div class="form-group">
                         <label for="productcolour"><b>Product Colour</b></label>
                         <input type="text" class="form-control" id="pcol" value={col} onChange={(e) => setcol(e.target.value)} />
                       </div>

                       <div class="form-group">
                         <div class="form-check form-check-flat form-check-primary">
                           <label class="form-check-label">
                            
                           </label>
                         </div>
                       </div>
                       
                     </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-danger" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-success" onClick={()=>saveedit(pid)}>Save changes</button>
      </div>
    </div>
  </div>
</div>
<div class="modal fade" id="exampleCatModel" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Remove Product</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
      <h5>Are You Sure Want to Delete This Product? </h5>
      </div>
      <div class="modal-footer">
        <button type="button"  class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onClick={()=>Deleteprod(prodid)}>Delete</button>
      </div>
    </div>
  </div>
</div>
	</>
  )
}

export default Allproduct;
