import React,{useState} from "react";
import {Card,Input,Button,DatePicker,message} from "antd";
import {useParams,useNavigate} from "react-router-dom";
import {sendPolicyEmail} from "../../Email/EmailService.js"

const CreatePolicy=()=>{

const {proposalId}=useParams();

const nav=useNavigate();

const [policyData,setPolicyData]=useState({
name:"",
vehicleType:"",
coverageType:"",
basePrice:"",
description:"",
addOns:"",
endDate:""
});

const handleChange=(e)=>{

setPolicyData({
...policyData,
[e.target.name]:e.target.value
});

};

const handleDateChange=(date,dateString)=>{

setPolicyData({
...policyData,
endDate:dateString
});

};

const handleCreatePolicy=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/policy/create/${proposalId}`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${localStorage.getItem("token")}`
},
body:JSON.stringify(policyData)
}
);

if(response.ok){

const data=await response.json();

sendPolicyEmail({

name:data.data.user.name,

email:data.data.user.email,

policyName:data.data.name,

endDate:data.data.endDate

});

message.success("Policy Created Successfully");

setTimeout(()=>{

nav("/officer-dashboard");

},1500);

}else{

message.error("Policy Creation Failed");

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
Activate Policy
</h1>

<label>Policy Name</label>

<Input
size="large"
name="name"
value={policyData.name}
onChange={handleChange}
/>

<br/><br/>

<label>Vehicle Type</label>

<Input
size="large"
name="vehicleType"
value={policyData.vehicleType}
onChange={handleChange}
/>

<br/><br/>

<label>Coverage Type</label>

<Input
size="large"
name="coverageType"
value={policyData.coverageType}
onChange={handleChange}
/>

<br/><br/>

<label>Base Price</label>

<Input
size="large"
type="number"
name="basePrice"
value={policyData.basePrice}
onChange={handleChange}
/>

<br/><br/>

<label>Description</label>

<Input.TextArea
rows={3}
name="description"
value={policyData.description}
onChange={handleChange}
/>

<br/><br/>

<label>Add Ons</label>

<Input
size="large"
name="addOns"
value={policyData.addOns}
onChange={handleChange}
/>

<br/><br/>

<label>Policy End Date</label>

<DatePicker
size="large"
style={{width:"100%"}}
onChange={handleDateChange}
/>

<br/><br/>

<Button
type="primary"
block
size="large"
onClick={handleCreatePolicy}
style={{
background:"#2563EB",
height:"45px"
}}
>
Activate Policy
</Button>

</Card>

</div>

);

};

export default CreatePolicy;