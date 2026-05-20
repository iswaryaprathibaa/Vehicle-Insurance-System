import React,{useState} from "react";
import {ToastContainer,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {Card,Input,Button,DatePicker,Segmented} from "antd";

import {
UserOutlined,
MailOutlined,
PhoneOutlined,
LockOutlined,
IdcardOutlined
} from "@ant-design/icons";

import {Link,useNavigate} from "react-router-dom";

const Signup=()=>{
let nav=useNavigate();

const [signupData,setSignupData]=useState({
name:"",
email:"",
password:"",
phone:"",
dateOfBirth:"",
aadhaarNumber:"",
panNumber:"",
address:"",
employeeId:"",
role:"USER"
});

const handleChange=(e)=>{
setSignupData({...signupData,[e.target.name]:e.target.value});
};

const handleRoleChange=(value)=>{
setSignupData({...signupData,role:value});
};

const handleDateChange=(date,dateString)=>{
setSignupData({...signupData,dateOfBirth:dateString});
};

const handleSignup=async()=>{

try{
let url="";
let payload={};
if(signupData.role==="USER"){
url="http://localhost:8080/api/auth/saveuser";
payload={
name:signupData.name,
email:signupData.email,
password:signupData.password,
phone:signupData.phone,
dateOfBirth:signupData.dateOfBirth,
aadhaarNumber:signupData.aadhaarNumber,
panNumber:signupData.panNumber,
address:signupData.address
};
}else{
url="http://localhost:8080/api/auth/saveofficer";
payload={
name:signupData.name,
email:signupData.email,
password:signupData.password,
phone:signupData.phone,
employeeId:signupData.employeeId
};
}
const response=await fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(payload)
});
if(response.ok){

const data=await response.json();
console.log(data);
toast.success("Signup Successful");

setTimeout(()=>{
nav("/login");
},1500);

}else{

const errorData=await response.json();
console.log(errorData);
if(typeof errorData==="object"){
toast.error(Object.values(errorData).join(", "));
}
else{
toast.error("Registration Failed");
}
}

}catch(error){

console.error(error);
toast.error("Server Error");
}
};

return(

<>

<ToastContainer position="top-right" autoClose={3000} theme="colored"/>

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
minHeight:"100vh",
backgroundColor:"#276ace",
padding:"40px 0"
}}>

<Card style={{
width:"500px",
borderRadius:"15px",
boxShadow:"0px 5px 20px rgba(0,0,0,0.1)",
borderTop:"5px solid #E6C229"
}}>

<div style={{
textAlign:"center",
marginBottom:"30px"
}}>

<h1 style={{
margin:"0",
fontSize:"38px",
fontWeight:"bold"
}}>

<span style={{color:"#E6C229"}}>POLICY</span>

<span style={{color:"#3470bf"}}>PRO</span>

</h1>

<p style={{color:"gray"}}>Create your account</p>

</div>

<div style={{
display:"flex",
justifyContent:"center",
marginBottom:"20px"
}}>

<Segmented
size="large"
value={signupData.role}
onChange={handleRoleChange}
options={[
{label:"User",value:"USER"},
{label:"Officer",value:"OFFICER"}
]}
style={{
backgroundColor:"#dbeafe",
padding:"5px"
}}
/>

</div>

<label style={{fontWeight:"600"}}>Full Name</label>

<br/><br/>

<Input
size="large"
prefix={<UserOutlined/>}
placeholder="Enter Name"
name="name"
value={signupData.name}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>Email Address</label>

<br/><br/>

<Input
size="large"
prefix={<MailOutlined/>}
placeholder="Enter Email"
name="email"
value={signupData.email}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>Phone Number</label>

<br/><br/>

<Input
size="large"
prefix={<PhoneOutlined/>}
placeholder="Enter Phone Number"
name="phone"
value={signupData.phone}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>Password</label>

<br/><br/>

<Input.Password
size="large"
prefix={<LockOutlined/>}
placeholder="Enter Password"
name="password"
value={signupData.password}
onChange={handleChange}
/>

<br/><br/>

{signupData.role==="USER" && (

<>

<label style={{fontWeight:"600"}}>Date Of Birth</label>

<br/><br/>

<DatePicker
size="large"
style={{width:"100%"}}
onChange={handleDateChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>Aadhaar Number</label>

<br/><br/>

<Input
size="large"
prefix={<IdcardOutlined/>}
placeholder="Enter Aadhaar Number"
name="aadhaarNumber"
value={signupData.aadhaarNumber}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>PAN Number</label>

<br/><br/>

<Input
size="large"
prefix={<IdcardOutlined/>}
placeholder="Enter PAN Number"
name="panNumber"
value={signupData.panNumber}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>Address</label>

<br/><br/>

<Input.TextArea
rows={4}
placeholder="Enter Address"
name="address"
value={signupData.address}
onChange={handleChange}
/>

<br/><br/>

</>

)}

{signupData.role==="OFFICER" && (

<>

<label style={{fontWeight:"600"}}>Employee ID</label>

<br/><br/>

<Input
size="large"
prefix={<IdcardOutlined/>}
placeholder="Enter Employee ID"
name="employeeId"
value={signupData.employeeId}
onChange={handleChange}
/>

<br/><br/>

</>

)}

<Button
type="primary"
block
size="large"
onClick={handleSignup}
style={{
backgroundColor:"#2F4F9F",
height:"45px",
fontWeight:"600"
}}
>
Create Account
</Button>

<br/><br/>

<p style={{textAlign:"center"}}>

Already have an account?

<Link
to="/login"
style={{
marginLeft:"5px",
color:"#E6C229",
fontWeight:"600"
}}
>
Login
</Link>

</p>

</Card>

</div>

</>

);
};

export default Signup;