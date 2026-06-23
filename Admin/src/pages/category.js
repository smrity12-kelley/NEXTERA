import React, { useState, useEffect } from 'react';
import Axios from 'axios';

function Category() {


  let data = JSON.parse(sessionStorage.getItem("Admin"));
  let role = data.type ;

  const [category, setCategory] = useState('');
  const [catname, setCatname] = useState('');
  const [desc, setDesc] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    Axios.get("http://localhost:1337/api/fetchcat")
      .then((response) => {
        setList(response.data);
      })
      .catch(error => console.error('Error fetching categories:', error));
  }, []);

  const addCategory = (e) => {
    e.preventDefault();
    Axios.post('http://localhost:1337/api/insert1', { category, catname, desc })
      .then((response) => {
        alert('Category added successfully');
        window.location = "/cat";
      })
      .catch(error => {
        console.error('Error adding category:', error);
        alert('An error occurred while adding the category');
      });
  };

const [cid, setcid] = useState(null);
const [name, setcatName] = useState(null);
const [des, setCatdesc] = useState(null);
const [categ , setcateg] = useState(null);

const Edititem = (cid, cat, cat_name, cat_desc) => {
  setcid(cid);
  setcateg(cat);
  setcatName(cat_name);
  setCatdesc(cat_desc);
};


  const saveedit=(cid)=>{
  
      Axios.post("http://localhost:1337/api/editcat",{cid:cid, name:name, des:des, categ:categ}).then((response)=>{
        alert("updated successfully..");
        window.location="/cat"
      })
  }

 const remove=(cid)=>{
  setcid(cid);
 }

const Deletecat=(cid)=>{
  Axios.post("http://localhost:1337/api/removecat",{cid:cid}).then((response)=>{
    alert("successfully deleted.")
    window.location="/cat"
  }) 
}
  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">Category Form</h3>
        </div>
        <div className="row">


        {role === 'Admin' && ( 
          <>
          <div className="col-md-5">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Add Category</h4>
                <form className="forms-sample" onSubmit={addCategory}>
                  <div className="forms-sample">
                    <div className="form-group">
                      <label htmlFor="category">Category</label>
                      <select name="category" id="category" className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
                      
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Luggage">Luggage</option>
                        <option value="Gift Combos">Gift Combos</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="catname">Category Name</label>
                      <input type="text" className="form-control" id="catname" required value={catname} onChange={(e) => setCatname(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="desc">Category Description</label>
                      <textarea className="form-control" id="desc" required value={desc} onChange={(e) => setDesc(e.target.value)} />
                    </div>
                    <center>
                      <button type="submit" className="btn btn-primary mr-2">Submit</button>
                      <button className="btn btn-light">Cancel</button>
                    </center>
                  </div>
                </form>
              </div>
            </div>
          </div>



          <div className="col-md-7">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Category table</h4>
                <table className="table table-striped" style={{ marginTop: "36px", marginLeft: "100px" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ color: "white" }}>#</th>
                      <th scope="col" style={{ color: "white" }}>Category Name</th>
                      <th scope="col" style={{ color: "white" }}>Sub-Category Name</th>
                      <th scope="col" style={{ color: "white" }}>Category Description</th>
                      <th scope="col" style={{ color: "white" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((val, index) => (
                      <tr key={index}>
                        <td scope="row">{index + 1}</td>
                        <td>{val.category}</td>
                        <td>{val.cat_name}</td>
                        <td>{val.cat_desc}</td>
                        <td style={{display:"flex", gap:"2px"}}>	
                      <button type="button"  data-target="#exampleModal" data-toggle="modal"  class="btn btn-primary btn-rounded btn-icon" onClick={()=> Edititem(val.cat_id, val.category,val.cat_name,val.cat_desc)}>
                        <i class="fa fa-solid fa-pen"></i> </button>
                       &nbsp;			
                    <button data-target="#exampleCatModel" data-toggle="modal" onClick={()=>remove(val.cat_id)}  class="btn btn-outline-secondary btn-rounded btn-icon">
                          <i  class="fas fa-trash text-success"></i>     </button>                     
                       </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

    <div class="modal fade" id="exampleModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Edit category</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      
      <div className="modal-body">
    <h4>Change Details</h4>
    <div className="form-group">
        <label htmlFor="category">Category</label>
        <select name="category" id="category" className="form-control" value={categ} onChange={(e) => setcateg(e.target.value)}>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Luggage">Luggage</option>
            <option value="Gift Combos">Gift Combos</option>
        </select>
    </div>

    <div className="form-group">
        <label htmlFor="catname">Category Name</label>
        <input type="text" className="form-control" id="catname" required value={name} onChange={(e) => setcatName(e.target.value)} />
    </div>

    <div className="form-group">
        <label htmlFor="desc">Category Description</label>
        <textarea className="form-control" id="desc" required value={des} onChange={(e) => setCatdesc(e.target.value)} />
    </div>
</div>

      <div class="modal-footer">
        <button type="button" class="btn btn-danger" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-success" onClick={()=>saveedit(cid)}>Save changes</button>
      </div>
    </div>
  </div>
</div>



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
      <h5>Are You Sure Want to Delete This Cetegory? </h5>
      </div>
      <div class="modal-footer">
        <button type="button"  class="btn btn-primary" data-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onClick={()=>Deletecat(cid)}>Delete</button>
      </div>
    </div>
  </div>
</div>
              </div>
            </div>
          </div>
          </>
          )}
          :
          {role === 'Staff' && ( 
          <>
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Category table</h4>
                <table className="table table-striped" style={{ marginTop: "36px", marginLeft: "100px" }}>
                  <thead>
                    <tr>
                      <th scope="col" style={{ color: "white" }}>#</th>
                      <th scope="col" style={{ color: "white" }}>Category Name</th>
                      <th scope="col" style={{ color: "white" }}>Sub-Category Name</th>
                      <th scope="col" style={{ color: "white" }}>Category Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((val, index) => (
                      <tr key={index}>
                        <td scope="row">{index + 1}</td>
                        <td>{val.category}</td>
                        <td>{val.cat_name}</td>
                        <td>{val.cat_desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          </>
          )}
        


        </div>
      </div>
    </div>

    
  );
}

export default Category;
