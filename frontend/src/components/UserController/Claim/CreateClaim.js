import React,{useState} from "react";
import {Card,Input,Button,message} from "antd";
import {useParams,useNavigate} from "react-router-dom";

const CreateClaim=()=>{

const {policyId}=useParams();

const nav=useNavigate();

const [description,setDescription]=useState("");

const handleSubmit=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/claim/create/${policyId}`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${localStorage.getItem("token")}`
},
body:JSON.stringify({
description
})
}
);

if(response.ok){

message.success("Claim Raised Successfully");

setTimeout(()=>{
nav("/myclaims");
},1500);

}else{

message.error("Failed To Raise Claim");
}

}catch(error){

console.log(error);

message.error("Server Error");
}
};

return(

<div style={{
padding:"40px",
background:"#f4f7ff",
minHeight:"100vh"
}}>

<Card>

<h1 style={{
marginBottom:"25px",
color:"#1E3A8A"
}}>
Raise Claim
</h1>

<label>Claim Description</label>

<Input.TextArea
rows={5}
placeholder="Describe the issue"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<br/><br/>

<Button
type="primary"
block
size="large"
onClick={handleSubmit}
style={{
background:"#2563EB",
height:"45px"
}}
>
Submit Claim
</Button>

</Card>

</div>

);

};

export default CreateClaim;