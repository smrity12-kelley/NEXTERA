import React from 'react';
import { Link } from 'react-router-dom';
function Footer()
{

return(
<>

<footer class="footer">
          <div class="d-sm-flex justify-content-center justify-content-sm-between">
            <span class="text-muted text-center text-sm-left d-block d-sm-inline-block">2024.</span>
            {/* <span class="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">Hand-crafted & made with <i class="far fa-heart text-danger"></i></span> */}
            <Link to="" style={{textDecoration:"none",color:"blue",fontSize:"20px" }}>Levish</Link>
          </div>
        </footer>



</>

);



}
export default Footer;