import React,{useState} from "react";
import {Card,Input,Button,Checkbox} from "antd";
import {MailOutlined,LockOutlined} from "@ant-design/icons";
import {Link, useNavigate} from "react-router-dom";
import {ToastContainer,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login=()=>{
    let nav=useNavigate();

const [loginData,setLoginData]=useState({
email:"",
password:""
});

const handleChange=(e)=>{

setLoginData({
...loginData,
[e.target.name]:e.target.value
});

};
const handleLogin = async () => {

    if (!loginData.email || !loginData.password) {
          alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
         }
        );
        const data = await response.json();
        console.log(data);
        if (response.ok) {
            toast.success("Login successful");

            localStorage.setItem("token", data.jwt);
            localStorage.setItem("role",data.userRole);
            localStorage.setItem("userId",data.userId);
            localStorage.setItem("email",data.email);

            if (data.userRole === "USER") {
                setTimeout(() => {
                    nav("/user-dashboard")
                }, 3500);
            }
            else if (data.userRole === "OFFICER") {
                setTimeout(() => {
                    nav("/officer-dashboard")
                }, 1500);
            }
            else {
                nav("/");
            }

        } else {

            toast.error(
                data.message || "Invalid credentials"
            );
        }

    } catch (error) {

        console.log(error);
        toast.error("Something went wrong");
    }
};

return(<>
<ToastContainer/>

<div style={{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",backgroundColor:"#3470bf"}}>

<Card
style={{
width:"420px",
borderRadius:"15px",
boxShadow:"0px 5px 20px rgba(0,0,0,0.1)",
borderTop:"5px solid #E6C229",

}}
>

<div style={{textAlign:"center",marginBottom:"30px"}}>

<h1 style={{margin:"0",fontSize:"38px",fontWeight:"bold"}}>

<span style={{color:"#E6C229"}}>
POLICY
</span>

<span style={{color:"#3470bf"}}>
PRO
</span>

</h1>

<p style={{color:"gray"}}>
Login to your account
</p>

</div>

<label style={{fontWeight:"600"}}>
Email Address
</label>

<br/><br/>

<Input
size="large"
prefix={<MailOutlined/>}
placeholder="Enter Email"
name="email"
value={loginData.email}
onChange={handleChange}
/>

<br/><br/>

<label style={{fontWeight:"600"}}>
Password
</label>

<br/><br/>

<Input.Password
size="large"
prefix={<LockOutlined/>}
placeholder="Enter Password"
name="password"
value={loginData.password}
onChange={handleChange}
/>

<br/><br/>

<div style={{display:"flex",justifyContent:"space-between"}}>

<Checkbox>
Remember Me
</Checkbox>

<span style={{color:"#2F4F9F",cursor:"pointer"}}>
Forgot Password?
</span>

</div>

<br/><br/>

<Button
type="primary"
block
size="large"
onClick={handleLogin}
style={{
backgroundColor:"#2F4F9F",
height:"45px",
fontWeight:"600"
}}
>
Login
</Button>

<br/><br/>

<p style={{textAlign:"center"}}>

Don't have an account?

<Link
to="/signup"
style={{
marginLeft:"5px",
color:"#E6C229",
fontWeight:"600"
}}
>
Signup
</Link>

</p>

</Card>

</div>
</>
);

};

export default Login;