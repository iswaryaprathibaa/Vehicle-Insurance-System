import React from "react";
import {Link} from "react-router-dom";
import {Button} from "antd";

const Navbar=()=>{

return(

<nav style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"15px 35px",backgroundColor:"White",borderBottom:"3px solid #E6C229"}}>

<div style={{display:"flex",alignItems:"center",gap:"40px"}}>

<div style={{display:"flex",alignItems:"center",gap:"10px"}}>

<img
src="/logo.png"
alt="POLICYPRO Logo"
style={{width:"55px",height:"75px",objectFit:"contain"}}
/>

<h1 style={{margin:"0",fontSize:"42px",fontWeight:"bold"}}>

<span style={{color:"#E6C229",}}>
POLICY
</span>

<span style={{color:"#3470bf"}}>
PRO
</span>

</h1>

</div>



<Link to="/" style={{color:"black",textDecoration:"none",fontSize:"16px",fontWeight:"500"}}>
Home
</Link>

<Link to="/about" style={{color:"Black",textDecoration:"none",fontSize:"16px",fontWeight:"500"}}>
About Us
</Link>

<Link to="/contact" style={{color:"Black",textDecoration:"none",fontSize:"16px",fontWeight:"500"}}>
Contact
</Link>

</div>



<div style={{display:"flex",gap:"15px"}}>

<Link to="/login">

<Button type="primary" style={{backgroundColor:"#2F4F9F"}}>
Login
</Button>

</Link>

<Link to="/signup">

<Button type="primary" style={{backgroundColor:"#2F4F9F"}}>
Signup
</Button>

</Link>

</div>

</nav>

);

};

export default Navbar;