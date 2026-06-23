import React, { useEffect, useState } from "react";
import Axios from "axios";

function Product() {
  const [upload, setUpload] = useState("");
  const [upload2, setUpload2] = useState("");
  const [upload4, setUpload4] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    Axios.get("http://localhost:1337/api/fetchcat").then((response) => {
      setList(response.data);
    });
  }, []);

  const verify = (e) => {
    e.preventDefault(); // Prevents default form submission behavior
    var config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    var category = document.getElementById("ctgr").value;
    var pname = document.getElementById("pname").value;
    var pdesc = document.getElementById("pdes").value;
    var pprice = document.getElementById("pprice").value;
    var productimage = upload;
    var productimage2 = upload2;
    var productimage4 = upload4;
    var productcolour = document.getElementById("pcol").value;

    var data = new FormData();
    data.append("rpimage", productimage);
    data.append("rpimage2", productimage2);
    data.append("rpimage4", productimage4);
    data.append("category", category);
    data.append("pname", pname);
    data.append("pdesc", pdesc);
    data.append("pprice", pprice);
    data.append("productcolour", productcolour);

    Axios.post("http://localhost:1337/api/insert2", data, config)
      .then((response) => {
        alert("Product added successfully");
        window.location = "/pdt";
      })
      .catch((error) => {
        console.error("Error adding product:", error);
      });
  };

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">Product Form</h3>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Add Product</h4>

                <form className="forms-sample" onSubmit={verify}>
                  <div className="row">
                    {/* Column 1 */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="category"><b>Category</b></label>
                        <select name="category" id="ctgr" className="form-control" required>
                          <option value="">Select Category</option>
                          {list.map((val) => (
                            <option key={val.cat_id} value={val.cat_id}>
                              {val.category} / {val.cat_name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productname"><b>Product Name</b></label>
                        <input type="text" className="form-control" id="pname" required placeholder="Enter The Name Of Product"/>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productprice"><b>Product Price</b></label>
                        <input type="number" className="form-control" id="pprice" required placeholder="Enter The price Of Product"/>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productimage"><b>Product Image</b></label>
                        <input type="file" className="form-control" id="productimage" required onChange={(e) => setUpload(e.target.files[0])}/>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="productdesc"><b>Product Description</b></label>
                        <textarea className="form-control" id="pdes" required placeholder="Enter Description of Product"></textarea>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productimage2"><b>Product Image-2</b></label>
                        <input type="file" className="form-control" id="productimage2" required onChange={(e) => setUpload2(e.target.files[0])}/>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productimage3"><b>Product Image-3</b></label>
                        <input type="file" className="form-control" id="productimage4" required onChange={(e) => setUpload4(e.target.files[0])}/>
                      </div>

                      <div className="form-group">
                        <label htmlFor="productcolour"><b>Product Colour</b></label>
                        <input type="text" className="form-control" id="pcol" required placeholder="Enter Product Colour"/>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <button type="submit" className="btn btn-primary mr-2">Submit</button>
                    <button type="reset" className="btn btn-light">Cancel</button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
