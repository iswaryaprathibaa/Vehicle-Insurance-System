import React from "react";
import {Card,Button} from "antd";
import { Link } from "react-router-dom";

const SuccessPage=()=>{

return(

<div
style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
backgroundColor:"#f5f5f5"
}}
>

<Card
style={{
width:"500px",
textAlign:"center",
padding:"30px",
borderRadius:"15px",
boxShadow:"0px 5px 15px rgba(0,0,0,0.1)"
}}
>



<h1
style={{
color:"#2F4F9F",
marginBottom:"20px"
}}
>
Request Submitted Successfully
</h1>

<p
style={{
fontSize:"18px",
color:"gray",
lineHeight:"30px"
}}
>
Thank you for contacting Us.
<br/>
Our support team will get back to you shortly.
</p>

<Link to="/">
<Button
type="primary"
size="large"
style={{
marginTop:"25px",
backgroundColor:"#2F4F9F"
}}
>
Back to Home
</Button>
</Link>


</Card>

</div>

);

};

export default SuccessPage;