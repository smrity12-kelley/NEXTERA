var mysql =require("mysql");
var express =require("express");
var app = express();
var cors =require("cors");
const multer = require('multer');
var bodyParser = require("body-parser");
const path=require("path");

const nodemailer = require("nodemailer");
app.use("/public", express.static("public"));
app.use(bodyParser.urlencoded({ extended: true })); 


var con=mysql.createConnection(
    {
        host:"localhost",
        user:"root",
        password:"",
        database:"lavish_new",
    }
);


app.use(express.json());
app.use(cors());



con.connect(function(err)
{
    if(err) throw err;
    console.log("connected!");
}
);

//search

app.post("/api/search",(req,resp)=>{

    var data=req.body.udata;
    console.log(data);

   const query = " SELECT * from manage_product  WHERE p_name like '" + data + "%'";
   con.query(query,[data],(err,result)=>{
       console.log([result]);
          resp.send(result);

   });
});

app.post("/api/insert",(req,resp)=>{
   
    var user_name = req.body.name;
    var user_pwd = req.body.password;
    var user_email = req.body.email;
    var user_address = req.body.address;
    var user_number = req.body.number;
    const query="Insert into manage_user (user_name,user_pwd,user_email,user_address,user_number) values(?,?,?,?,?)";
    con.query(query,[user_name,user_pwd,user_email,user_address,user_number]);
    resp.json("");
});

app.get("/api/fetchuser",(req,res)=>{

  const sel = "select * from manage_user";
  con.query(sel,(err,result)=>{
    console.log(result);
    res.json(result);
  });
  
})

// Endpoint to handle category insertion
app.post("/api/insert1", (req, res) => {
    const { category, desc, catname } = req.body;

    // console.log(category)
    const query = "INSERT INTO manage_category (category, cat_name, cat_desc) VALUES (?, ?, ?)";
    con.query(query, [category, catname, desc], (err, result) => {
      if (err) {
        console.error('Error adding category:', err);
        res.status(500).send('An error occurred while adding the category');
      } else {
        res.status(200).send('Category added successfully');
      }
    });
  });
  
app.get("/api/fetchcat",(req,res)=>{

    const sel = "select * from manage_category";
    con.query(sel,(err, result)=>{
            res.json(result);
    })
});

app.get("/api/fetchcatwomen",(req,res)=>{

  const sel = "select * from manage_category where  category= 'Women' ";
  con.query(sel,(err, result)=>{
          res.send(result);
  })

})

app.get("/api/fetchcatmen",(req,res)=>{

  const sel = "select * from manage_category where category= 'Men' ";
  con.query(sel,(err, result)=>{
          res.send(result);
  })
});

app.get("/api/get_cat",(req,resp)=>{

    const ins = "Select * from manage_category";
    con.query(ins,(err,result)=>{
         
           resp.send(result);

    });
   }); 

   const storage = multer.diskStorage({
    destination: path.join(__dirname, './public/'),
    filename: function(req, file, callback) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        callback(null, uniqueSuffix + '-' + path.extname(file.originalname));
    }
});

var upload1=multer({storage:storage});
var multi=upload1.fields([{name:'rpimage'},{name:'rpimage2'},{name:'rpimage4'}]);
app.post("/api/insert2", multi, (req, resp) => {
  if (req.files) {
      const a = req.files.rpimage[0];
      const b = req.files.rpimage2[0];
      const d = req.files.rpimage4[0];
      const f1name = a.filename;
      const f2name = b.filename;
      const f4name = d.filename;
      const cat_id = req.body.category;
      const p_name = req.body.pname;
      const p_price = req.body.pprice;
      const p_colour = req.body.productcolour;
      const p_desc = req.body.pdesc;
      const query = "INSERT INTO manage_product (cat_id, p_name, p_discription, p_price, p_image, p_image2, p_image3, p_colour) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
      con.query(query, [cat_id, p_name, p_desc, p_price, f1name, f2name, f4name, p_colour], (err, result) => {
          if (err) {
              console.error("Error inserting into database:", err);
              resp.status(500).json({ error: "An error occurred while inserting data." });
          } else {
              console.log("Inserted", result.affectedRows, "row(s).");
              resp.json(result);
          }
      });
  } else {
      resp.status(400).json({ error: "No files uploaded." });
  }
});
var upload2=multer({storage:storage});
var mul=upload2.fields([{name:'rpimage'},{name:'rpimage2'},{name:'rpimage4'}]);

app.post("/api/edititemdetail", mul, (req, resp) => {
    if (req.files) {
    console.log("api calls")
      const a = req.files.rpimage[0];
      const b = req.files.rpimage2[0];
      const c = req.files.rpimage4[0];

   
    var p_desc = req.body.desc;
    var p_name = req.body.name;
    var p_colour = req.body.col;
    var p_price = req.body.prc;
   
      const f1name = a.filename;
      const f2name = b.filename;
      const f3name = c.filename;

      console.log(f1name, f2name, f3name);
    var pid = req.body.pid;
  
    console.log(p_name + "," + pid);
    console.log(p_colour + " " + p_desc + " " + p_price);
  
    const udt = "update manage_product set p_name = ? , p_discription = ?, p_price = ?, p_image = ?, p_image2 = ?, p_image3 = ?, p_colour = ? where p_id = ?";
    con.query(
      udt,
      [p_name, p_desc, p_price, f1name, f2name, f3name, p_colour, pid],
      (err, result) => {
        resp.send(result);
      }
    );
    }
    else {
        console.error( "No files uploaded.");
    }
  });


app.post("/api/owner", (req, resp) => {
    var username = req.body.email;
    var userpassword = req.body.password;
    const role = req.body.type;
   

    if (role === "Admin") {
        const query = "SELECT * FROM admin_login WHERE email=? AND password= ?";
        con.query(query, [username, userpassword], (err, result) => {
            if (err) {
                resp.status(500).send({ error: "Internal Server Error" });
                return;
            }
            if (result.length > 0) {
                console.log(result);
                resp.send(result);
            } else {
                resp.send({ message: "Please enter correct email id and password" });
            }
        });
    } else if (role === "Staff") {
       // console.log(role);
        const query = "SELECT * FROM tbl_staff WHERE staff_mail=? AND staff_pass=? ";
        con.query(query, [username, userpassword], (err, result) => {
            if (err) {
                resp.status(500).send({ error: "Internal Server Error" });
                return;
            }
            if (result.length > 0) {
                console.log(result);
                resp.send(result);
            } else {
                resp.send({ message: "Please enter correct email id and password" });
            }
        });
    } else {
        resp.status(400).send({ message: "Invalid role specified" });
    }
});






//LOGIN

app.post("/api/login",(req,resp)=>{

    var user_email1 = req.body.email;
    var user_pwd1 = req.body.password;

    console.log(user_email1);
    // console.log(user_pwd1);
    const query="select * from manage_user where user_email=? and user_pwd=? and user_status ='Unblock'";
    con.query(query,[user_email1,user_pwd1],(err,result)=>{
        if (err) throw err;
      //  console.log(result);
        if(result.length > 0)
        {
            resp.send(result);
           }
        else
        {  resp.send({message:"Please enter correct email id and password"});

             }
    });
});






    //Addtocart(M)
    
 app.post("/api/cartItems",(req,resp)=>{

    var proid = req.body.id;
    var proemail = req.body.email;
   console.log(proid );
   console.log(proemail);

    const query="Select * from add_to_cart where p_id=? and user_id=? ";
    con.query(query,[proid,proemail],(err,result)=>{
        if(result.length > 0)
        {
            resp.send({message:" Product is already in the cart !! "});  
        }
        else
        {
            const query="Insert into add_to_cart (p_id,user_id) values(?,?)";
            con.query(query,[proid,proemail]);
          

          const del ="delete from  wishlist where p_id= ? and user_id=?  "
          con.query(del,[proid,proemail]);
          
            resp.send({message:" Product is added to the cart !! "});
             }
     } );
});


//Addtocart(W)

app.post("/api/cartItems1",(req,resp)=>{

    var proid = req.body.id;

    var proemail = req.body.email;

   console.log(proid );

   console.log(proemail);


    const query="Select * from add_to_cart where p_id=? and user_id=? ";

    con.query(query,[proid,proemail],(err,result)=>{

        if(result.length > 0)

        {

            resp.send({message:" Product is already in the cart !! "});

           
        }

        else

        {

            const query="Insert into add_to_cart (p_id,user_id) values(?,?)";

            con.query(query,[proid,proemail]);

            resp.send({message:" Product is added to the cart !! "});

          resp.send

             }

     } );

});

//Addtocart(V)

app.post("/api/cartItemsV",(req,resp)=>{

    var proid = req.body.id;

    var proemail = req.body.email;

   console.log(proid );

   console.log(proemail);


    const query="Select * from add_to_cart where p_id=? and user_id=? ";

    con.query(query,[proid,proemail],(err,result)=>{

        if(result.length > 0)

        {

            resp.send({message:" Product is already in the cart !! "});
           
           
        }

        else

        {

            const query="Insert into add_to_cart (p_id,user_id) values(?,?)";

            con.query(query,[proid,proemail]);

            resp.send({message:" Product is added to the cart !! "});

          resp.send

             }

     } );

});




//Add to Cart

app.get("/api/addtocart",(req,resp)=>{

     var email=req.query.email;
     console.log(email);

    const ins = "Select a.*,b.* from manage_product as a, add_to_cart as b where a.p_id=b.p_id and b.user_id=? and p_status=0 and  cart_status='unordered' ";
    con.query(ins,[email],(err,result)=>{
           console.log(result);
           resp.send(result);

    });
   });

//    app.post("/api/orderinsert", (req, res) => {
//         const { total, email } = req.body;
//         const order_id = Math.floor(100000 + Math.random() * 900000); 
//         const query = "Select  * from add_to_cart  Where user_id=?";
//         con.query(query, [email], (err, result) => {
//             var j = result.length;
//             for (i = 0; i < j; i++) {

//                 var qty = result[i].cart_quantity;
//                 var proid = result[i].p_id ;
//                 var amount = result[i].p_id ;
    
//                 const query = "Insert into payment(user_id, p_id, qty, order_id, payment_amount) values(?,?,?,?,?)";
//                 con.query(query, [email,proid, qty, order_id,]);
    
    
//             }



//         })
//     });

   app.post("/api/orderinsert", (req, res) => {
    const { total, email } = req.body;
console.log(total, email)
    const order_id = Math.floor(100000 + Math.random() * 900000); 

    const ins = "INSERT INTO payment (user_id, p_id, qty, order_id, payment_amount) SELECT a.user_id, a.p_id, a.cart_quantity, ?, ? FROM add_to_cart a LEFT JOIN payment b ON a.user_id = b.user_id AND a.p_id = b.p_id AND a.cart_quantity = b.qty WHERE a.user_id = ? AND b.p_id IS NULL;"
    con.query(ins, [order_id, total ,email], (err, result) => {
        if (err) {
            res.send({ msg: "error occurred" });
        } else {
            const del = "DELETE FROM add_to_cart WHERE user_id = ? ";
            con.query(del, [email],(err,result) => {
                console.log(result);
                res.send();
            })
        }
    })

    });


    app.get("/api/fetchorder",(req,res)=>{
        const id = req.query.email;
        //console.log(id);
      
        con.query("  SELECT order_id, payment_amount, when_oredered, COUNT(qty) AS qty_count FROM payment WHERE user_id = ? GROUP BY order_id, payment_amount, when_oredered;", [id], (err,result)=>{
            console.log(result);
            res.send(result);
        })
    })

// Wishlist

app.post("/api/wishlist",(req,resp)=>{

  var proid = req.body.id;
  var proemail = req.body.email;
 console.log(proid );
 console.log(proemail);


  const query="Select * from wishlist where p_id=? and user_id=? ";
  con.query(query,[proid,proemail],(err,result)=>{
      if(result.length > 0){
          resp.send({message:" Product is already in wishlist !! "});
      }

      else
      {
          const query="Insert into wishlist (p_id,user_id) values(?,?)";
          con.query(query,[proid,proemail]);
          resp.send({message:" Product is added to  wishlist !! "});
           }
   } );
});


   //Add to wishlist

app.get("/api/wish",(req,resp)=>{

    var email=req.query.email;
    console.log(email);

   const ins = "Select a.*,b.* from manage_product as a, wishlist as b where a.p_id=b.p_id and b.user_id=?";
   con.query(ins,[email],(err,result)=>{
          console.log(result);
          resp.send(result);

   });
  });


   // Remove Product from wishlist

   app.post("/api/removewish",(req,resp)=>{

    var removewishid=req.body.wishid;
    console.log(removewishid)
    var email = req.body.email
    console.log(email);

        const query = "DELETE FROM wishlist WHERE wish_id=? and user_id=?";
       con.query(query,[removewishid,email]);
       resp.send({message:"Product is Removed!"});
       resp.send


   });

   // Remove Product from cart

   app.post("/api/removepro",(req,resp)=>{

    var id=req.body.cartid;
    console.log(id);

        const query = "DELETE from add_to_cart where p_id= ?";
       con.query(query,[id]);
       resp.send();
   });
//ad
app.post("/api/ad",(req,resp)=>{

    var removecartid=req.body.cartid;
    console.log(removecartid);

        const query = "select * FROM add_to_cart WHERE cart_id=?";
       con.query(query,[removecartid]);
       resp.send({message:"Product is Removed!"});
    });
   // Remove Product from cart(admin)

   app.post("/api/removepro1",(req,resp)=>{

    var removepid=req.body.pid;
    console.log(removepid);

        const query = "update manage_product  Set  p_status=1 WHERE p_id=?";
       con.query(query,[removepid]);
       resp.send({message:"Product is Removed!"});

   });
 
   app.post("/api/removecat",(req,resp)=>{

    var cid=req.body.cid;
    console.log(cid);

       con.query("delete from manage_category where cat_id= ?",[cid],(err,result)=>{
        console.log(result+"deleted");
        resp.send(result);
       });
   });

// Update

app.post("/api/update",(req,resp)=>{

    var cartnewqty=req.body.newqty;
    var cartcid=req.body.cid;
    console.log(cartnewqty);
        console.log(cartcid);

        const query = "UPDATE add_to_cart SET cart_quantity=? WHERE cart_id=?";
       con.query(query,[cartnewqty,cartcid]);
       resp.send({message:"Product Updated!"});
       resp.send


   });

   // Place Order

 
  //  app.post("/api/placeorder", (req, resp) => {

  //   var email = req.body.email;
  
  //   const characters = '0123456789abcdefghijklmnopqrstuvwxyz';
  
  //   let result = '';
  
  //   for (let i = 6; i > 0; i--) {
  
  //     result += characters[Math.floor(Math.random() * characters.length)];
  
  //   }
  
  //   var fid = result;
  // console.log(fid);
  //   const query = "SELECT * FROM add_to_cart WHERE user_id = ?";
  
  //   con.query(query, [email], (err, result) => {
  
  //     if (err) {
  
  //       console.error(err);
  
   
  
  //     }
  
  //     if (result.length > 0) {
  
  //       const a = result.length;
  
  //       console.log("The length is " + a);
  
  //       for (i = 0; i < a; i++) {
  
  //         var qty = result[i].cart_quantity;
  
  //         var prid = result[i].p_id;
  
  //         console.log("The qty is " + qty);
  
  //         console.log("The prid is " + prid);
  
  //         const  insertQuery = "INSERT INTO product_order(final_id, user_id, p_id, order_quantity) VALUES (?, ?, ?, ?)";
  
  //         con.query(insertQuery, [fid, email, prid, qty], (err, result) => {
  
  //           if (err) {
  
  //             console.error(err);
  
  //             return resp.status(500).send({ message: "Error placing order" });
  
  //           }
  
  //         });
  
  //       }
  
  //     //  resp.send({ message: "Order placed successfully!" });
       
  //     } else {
  
  //       console.log("No cart items found");
  
  //           }
           
  //         const query1="DELETE From add_to_cart WHERE user_id=?";
  //         con.query(query1,[email]);





  //         const query2="Select * from manage_user where user_email=?";
  //         con.query(query2,[email],(err,result)=>{
  //             if(result.length > 0)
  //             {
  //                resp.send(result);
  //                var pass=result[0].user_pwd;
  //                 var name=result[0].user_name;
      
  //                const smtpTransport = nodemailer.createTransport({
  //                 host: "smtp.gmail.com",
  //                 port: 587,
  //                 secure: false,
  //                 auth: {
  //                   user: "pdiya11012@gmail.com",
  //                   pass: "wlstknhpoprnjmdt",
  //                 },
  //               });
  //               const message = {
  //                 from: "pdiya11012@gmail.com",
  //                 to: email,
                
  //                 subject: "EraNext",
  //                 text: "Hello , "  + name +"!"+ "\n" +" Your Passwors is Placed",
  //               };
      
  //              smtpTransport.sendMail(message, (error, info) => {
  //                 if (error) {
  //                   console.error(error);
  //                 } else {
  //                   //console.log("Email sent:", info.response);
  //                   resp.send({message:" Email send!!!"});
  //                 }
  //               });
      
  //                //console.log(pass);
  //             }
            
  //         });
  //     });
      
      


  //   });
  

  
     
  
//invoice





//searchm

app.post("/api/search1",(req,resp)=>{

    var data=req.body.udata;
    console.log(data);

   const query = " SELECT * from manage_product  WHERE cat_id=2 and p_name like '" + data + "%'";
   con.query(query,[data],(err,result)=>{
       console.log(result);
          resp.send(result);

   });
});



//    Get Orders

   app.get("/api/getorder",(req,resp)=>{

    var email=req.query.email;
    console.log(email);

   const ins = "Select a.*,b.* from manage_product  as a,  product_order as b where a.p_id=b.p_id and b.user_id=?";
   con.query(ins,[email],(err,result)=>{
          console.log(result);
          resp.send(result);

   });
  });


  
 
 
 
 
  // Get Orders(Admin)

  app.get("/api/getorderad",(req,resp)=>{

    var email=req.query.email;   
    console.log(email);

   const ins ="  SELECT order_id, payment_amount, when_oredered,user_id,status,  COUNT(qty) AS qty_count FROM payment where  status <> 3 GROUP BY order_id, payment_amount, when_oredered,user_id ,status ; "
   
//    SELECT DISTINCT order_id when_oredered  FROM payment;;
   //SELECT DISTINCT order_id FROM payment
    // SELECT DISTINCT b.order_id, a.*, b.*FROM manage_product AS a JOIN payment AS b ON a.p_id = b.p_id
   con.query(ins,[email],(err,result)=>{
          console.log(result);
          resp.send(result);

   });
  });

   // Get Invoice

   app.get("/api/getinvoice",(req,resp)=>{

    var email=req.query.email;
    var oid=req.query.oid;

    console.log(email + ", " + oid);

   con.query("SELECT * FROM payment INNER JOIN manage_product ON payment.p_id=manage_product.p_id where user_id=? and order_id=?;",[email, oid],(err,result)=>{
       if(err){
        console.error("error occured.");
       } else{
      console.log(result)
        resp.send(result);
       }

   });
  });

  //Forgot Password

  app.post("/api/email", (req,resp)=>{
   
    var email = req.body.name;

    const query="Select * from manage_user where user_email=?";
    con.query(query,[email],(err,result)=>{
        if(result.length > 0)
        {
           resp.send(result);
           var pass=result[0].user_pwd;
            var name=result[0].user_name;

            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com",
                port: 587,
                secure: false,
                auth: {
                  user: "techwithit28@gmail.com",
                  pass: "glalqhruukyladld",
                },
              });
              
          const message = {
            from: "abc@gmail.com",
            to: email,
          
            subject: "EraNext",
            text: "Hello , "  + name +"!"+ "\n" +" Your Passwors is --->>" + pass + "<<--- .",
          };

          transporter.sendMail(message, (error, info) => {
            if (error) {
              console.error(error);
            } else {
              resp.send(result);
              console.log("Email sent:", info.response);
            }
         
          });

           //console.log(pass);
        }
        else
        {
            resp.send({message:"You do not have an account "});
        }
    });
});




app.get("/api/get_proall",(req,resp)=>{

    var email=req.query.email;
    console.log(email);

   const ins ="Select a.*,b.* from manage_product  as a,  manage_category as b where a.p_status=0 and a.cat_id=b.cat_id";
   con.query(ins,(err,result)=>{
        
          resp.send(result);

   });
  });


//quick view


  app.get("/api/get_view",(req,resp)=>{
        var procat=req.query.id;

        console.log(procat);

     

        const ins = "select * from manage_product where p_id=? ";

        con.query(ins,[procat],(err,result)=>{

            console.log(result);

            resp.send(result);

        });

    });

 



// Edit Profile



app.post("/api/edit",(req,resp)=>{


    var editname = req.body.name;

    var editemail = req.body.email;

    var editaddress = req.body.add;

    var editmobileno = req.body.num;

  // console.log(editname);

  // console.log(editemail);

  // console.log(editaddress);

  // console.log(editmobileno);



        const query=" UPDATE manage_user  SET  user_name = ? , user_email = ? ,user_address = ? ,user_number = ?  WHERE  user_email=?";

        con.query(query,[editname,editemail,editaddress,editmobileno,editemail]);

        resp.send({message:" Details Updated !! "});

      resp.send
   

  });


 

 

  app.post("/api/updatepass",(req,resp)=>{


    var oldpass = req.body.oldpass;

    var newpass = req.body.newpass;

    var email = req.body.email;
   

const query="Select * from manage_user  where user_pwd=? and user_email=?  ";

con.query(query,[oldpass,email],(err,result)=>{

    if(result.length > 0)

    {


        const query2=" UPDATE manage_user  SET  user_pwd=?  WHERE  user_email=? ";

        con.query(query2,[newpass,email]);

        resp.send({message:" Details Updated !! "});
  

    }

    else

    {

        resp.send({message:"incorrect password !! "});

    }

 } );

 

});

app.post("/api/editcat", (req, res) => {
    var cat = req.body.categ; 
    var name = req.body.name;
    var des = req.body.des; 
    var cid = req.body.cid; 
    console.log(cat);
    // console.log(cid)

    const udt = "UPDATE manage_category SET category = ?, cat_name = ?, cat_desc = ? WHERE cat_id = ?";
    con.query(udt, [cat, name, des, cid], (err, result) => {
        if (err) {
            console.error("Error updating category:", err);
            res.status(500).send("Error updating category");
        } else {
            console.log("Category updated successfully:", result);
            res.send(result);
        }
    });
});


/////////////for men
app.get("/api/get_pro",(req,resp)=>{
  var procat=req.query.name;

 

  if(procat=="All")

  {

      const ins = "SELECT a.*,b.* from manage_category as b, manage_product as a where a.cat_id = b.cat_id and category= 'Men'and a.p_status=0" ;

  con.query(ins,(err,result)=>{



      resp.send(result);

  });}



  else

  {

  const sel = "SELECT a.*,b.* from manage_category as b, manage_product as a where a.cat_id = b.cat_id and category= 'Men' and and a.p_status=0 and cat_name= ? ";

  con.query(sel,[procat],(err,result)=>{


      resp.send(result);

  });

}

});





//Women  



app.get("/api/get_pro1",(req,resp)=>{
  var procat=req.query.name;

  console.log(procat);

  if(procat=="All")

  {

      const ins = "SELECT a.*,b.* from manage_category as b, manage_product as a where a.cat_id = b.cat_id and  a.p_status=0 and category= 'Women' ";

  con.query(ins,(err,result)=>{


      resp.send(result);

  });}


  else
  {
  const ins = "SELECT a.*,b.* from manage_category as b, manage_product as a where a.cat_id = b.cat_id and category= 'Women'  and  a.p_status=0 and cat_name= ?";

  con.query(ins,[procat],(err,result)=>{

      console.log(result);

      resp.send(result);

  });

}

});

   //Luggage  


  
   app.get("/api/get_lug",(req,resp)=>{
     


      const ins = "SELECT a.*,b.* from manage_category as b, manage_product as a where a.cat_id = b.cat_id and category= 'Women'";

      con.query(ins,(err,result)=>{

          console.log(result);

          resp.send(result);

      });


  });

//Gift Combos  

 
  
app.get("/api/get_gift",(req,resp)=>{
     


  const ins = "select * from manage_product where cat_id=4";

  con.query(ins,(err,result)=>{

      console.log(result);

      resp.send(result);

  });


});


app.post("/api/remuser",(req,res)=>{
 const uid = req.body.uid; 
  console.log(uid);

      const query = "update manage_user set user_status= '1' where user_id=?";
     con.query(query,[uid],(err,result)=>{
      res.send(result);
     });
});
app.post("/api/unblockuser",(req,res)=>{
    const uid = req.body.uid; 
     console.log(uid);
   
         const query = "update manage_user set user_status= '0' where user_id=?";
        con.query(query,[uid],(err,result)=>{
         res.send(result);
        });
   });
   



app.post("/api/contectusmsg",(req,res)=>{
  const name= req.body.name;
  const email = req.body.email;
  const msg = req.body.msg;

//   console.log(name + " ," + email);

  const ins = "Insert into tbl_conteactus(u_name, email_id, msg) values(?, ?, ?)";
  con.query(ins,[name, email, msg],(err,result)=>{
    res.send(result);
  })
})

app.get("/api/fetchid",(req,res)=>{

  const id = req.query.id;

  if(id==1){
     const sel= " Select a.*,b.* from manage_product as a, manage_category as b where a.cat_id=b.cat_id and p_status=0  and b.category='Women'  "
  con.query(sel,[id],(err, result)=>{ 
  res.send(result);
  })}
else{
   const sel= " select * from manage_product where p_status=0 and  cat_id=? "
 con.query(sel,[id],(err, result)=>{ 
  res.send(result);  })
}


})

//  const sel= " select * from manage_product where p_status=0 and  cat_id=? "
//  con.query(sel,[id],(err, result)=>{ 
//   res.send(result);
// })

app.get("/api/fetchmanid",(req,res)=>{

    const id = req.query.id;
  
    if(id==2){
       const sel= " Select a.*,b.* from manage_product as a, manage_category as b where a.cat_id=b.cat_id and p_status=0 and b.category='Men'  "
    con.query(sel,[id],(err, result)=>{ 
    res.send(result);
    })}
  else{
     const sel= " select * from manage_product where p_status=0 and  cat_id=? "
   con.query(sel,[id],(err, result)=>{ 
    res.send(result);  })
  }
  
  
  })
  


app.post("/api/insertstaff",(req,res)=>{
    const {sname,smail,mob,add} = req.body;
    const pass = 123456;
    // console.log(sname);
console.log(req.body)
    con.query("insert into tbl_staff (s_name, staff_mail, staff_pass, staff_mobile, address) values (?, ?, ?, ?, ?)",[sname,smail,pass,mob,add], (err,result)=>{
     
        res.json(result);
    })

    
})



app.get("/api/fetchstaff",(req,res)=>{
    con.query("select * from tbl_staff",(err,result)=>res.send(result));
})

app.post("/api/fatchprofile",(req, res)=>{
console.log("hell0")
    const email= req.body.email;

const sel= "select * from  manage_user where user_email=?"

    con.query(sel,[email],(err,result)=>{
        console.log(result)
        res.send(result)
    })
})


app.post("/api/remstaff",(req,res)=>{
    const sid = req.body.sid; 
     console.log(sid);
   
         const query = "update tbl_staff set staff_status= '0' where sid=?";
        con.query(query,[sid],(err,result)=>{
            console.log(result);
         res.send(result);
        });
   });


   app.post("/api/unbstaff",(req,res)=>{
    const sid = req.body.sid; 
 console.log(sid);
         const query = "update tbl_staff set staff_status= '1' where sid=?";
        con.query(query,[sid],(err,result)=>{
         res.send(result);
        });
   });


   app.post("/api/forgotadmin", (req, resp) => {
    var username = req.body.email;

    const role = req.body.type;
    // console.log(role);

    if (role === "Admin") {
        const query = "SELECT * FROM admin_login WHERE email=?";
        con.query(query, [username], (err, result) => {
           
            if (result.length > 0) {
                console.log(result);
                resp.send(result);
                var pass=result[0].password;
                 var name=result[0].name;
     
                 const transporter = nodemailer.createTransport({
                     host: "smtp.gmail.com",
                     port: 587,
                     secure: false,
                     auth: {
                       user: "techwithit28@gmail.com",
                       pass: "glalqhruukyladld",
                     },
                   });
                   
               const message = {
                 from: "abc@gmail.com",
                 to: username,
               
                 subject: "EraNext",
                 text: "Hello , "  + name +"!"+ "\n" +" Your Passwors is --->>" + pass + "<<--- .",
               };
     
               transporter.sendMail(message, (error, info) => {
                 if (error) {
                   console.error(error);
                 } else {
                   resp.send(result);
                   console.log("Email sent:", info.response);
                 }
              
               });
     
            } else {
                resp.send({ message: "Please enter correct email id " });
            }
        });
    } else if (role === "Staff") {
        const query = "SELECT * FROM tbl_staff WHERE staff_mail=? ";
        con.query(query, [username], (err, result) => {
          
            if (result.length > 0) {
                console.log(result);
                resp.send(result);
           var pass=result[0].staff_pass;
            var name=result[0].s_name;

            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com",
                port: 587,
                secure: false,
                auth: {
                  user: "techwithit28@gmail.com",
                  pass: "glalqhruukyladld",
                },
              });
              
          const message = {
            from: "abc@gmail.com",
            to: username,
          
            subject: "EraNext",
            text: "Hello , "  + name +"!"+ "\n" +" Your Passwors is --->>" + pass + "<<--- .",
          };

          transporter.sendMail(message, (error, info) => {
            if (error) {
              console.error(error);
            } else {
              resp.send(result);
              console.log("Email sent:", info.response);
            }
         
          });

            } else {
                resp.send({ message: "Please enter correct email id " });
            }
        });
    } else {
        resp.status(400).send({ message: "Invalid role specified" });
    }
});


app.get("/api/fetchstaffdd",(req,res)=>{
   
    con.query("SELECT COUNT(*) as usr FROM manage_user",(err,result)=>{
        if(result){
            
            res.send(result)
        }

    }
   
    );
})

;
app.get("/api/fetchcatss",(req,res)=>{
    con.query("SELECT COUNT(*) as st FROM tbl_staff ",(err,result)=>{
        if(result){
            // console.log(result)
            res.send(result)
        }});
})

app.get("/api/fetchprodss",(req,res)=>{
    con.query("SELECT COUNT(*) as mg FROM manage_product  ",(err,result)=>{
        if(result){
            // console.log(result)
            res.send(result)
        }});
})


app.post("/api/addrev",(req,resp)=>{
   console.log("api call")
    var name = req.body.name;
    console.log(name)
    var uid = req.body.uid;
    console.log(uid)
    var email = req.body.email;
    console.log(email)
    var description = req.body.description;
    console.log(description)
    var p_id = req.body.p_id;
    console.log(p_id)
    console.log("api call1")
    const query="Insert into manage_review (user_id,p_id,r_email,r_name,r_message) values(?,?,?,?,?)";

    con.query(query,[uid,p_id,email,name,description],(err, result)=>{
        console.log(result)
resp.send(result)
    });
  
});


   app.get("/api/get_review",(req,res)=>{
    const id = req.query.procat; 
     console.log(id);
   
         const query = "select * from  manage_review where p_id=?";
        con.query(query,[id],(err,result)=>{
         res.send(result);
        });
   });
   
   app.get("/api/user_det",(req,res)=>{
    const id = req.query.email; 
     console.log(id);
   
         const query = "select * from  manage_user where user_email=?";
        con.query(query,[id],(err,result)=>{
            console.log(result)
         res.send(result);
        });
   });
 app.get("/api/getodrdet",(req,resp)=>{

    
    var oid=req.query.oid;



   con.query("SELECT * FROM payment INNER JOIN manage_product ON payment.p_id=manage_product.p_id   ",(err,result)=>{
       if(err){
        console.error("error occured.");
       } else{
      
        resp.send(result);
       }

   });
  });

  app.get("/api/getodrdets",(req,resp)=>{

   
    var oid=req.query.oid;
   var uid= req.query.uid
    console.log(oid)
    console.log(uid)


   con.query("SELECT * FROM payment INNER JOIN manage_product ON payment.p_id = manage_product.p_id INNER JOIN manage_user ON payment.user_id = manage_user.user_email WHERE payment.order_id = ? AND manage_user.user_email = ?"
   ,[oid,uid],(err,result)=>{
       if(err){
        console.error("error occured.");
       } else{
      console.log(result)
        resp.send(result);
       }

   });
  });
  app.post("/api/accept_ord",(req,res)=>{
      const pid = req.body.pid; 
       console.log(pid);
     
           const query = "update payment set status= '1' where order_id=?";
          con.query(query,[pid],(err,result)=>{
           res.send(result);
          });
     });
     app.post("/api/reject_ord",(req,res)=>{
        const pid = req.body.pid; 
         console.log(pid);
       
             const query = "update payment set status= '2' where order_id=?";
            con.query(query,[pid],(err,result)=>{
             res.send(result);
            });
       });
    
       app.post("/api/deleteprod",(req,res)=>{
        const pid = req.body.pid; 
         console.log(pid);
       
             const query = "update payment set status= '3' where order_id=?";
            con.query(query,[pid],(err,result)=>{
             res.send(result);
            });
       });
    
       app.get("/api/filtercatsercats",(req,resp)=>{

    
        var user_email=req.query.user_email;
    console.log(user_email)
    
    let sel= "SELECT p_id  FROM payment where user_id=?" 

       con.query(sel,[user_email],(err,result)=>{
           if(err){
            console.error("error occured.");
           } else{
          
            resp.send(result);
           }
    
       });
      });



app.listen(1337);