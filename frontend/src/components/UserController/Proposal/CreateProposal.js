import React,{useState} from "react";
import {Card,Input,Button,Select} from "antd";
import {toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {useNavigate} from "react-router-dom";

const {Option}=Select;

const CreateProposal=()=>{

const nav=useNavigate();

const [proposalData,setProposalData]=useState({
vehicleName:"",
vehicleNumber:"",
manufactureYear:"",
selectedAddOns:""
});

const handleChange=(e)=>{
setProposalData({
...proposalData,
[e.target.name]:e.target.value
});
};

const handleAddOnChange=(value)=>{
setProposalData({
...proposalData,
selectedAddOns:value
});
};

const handleSubmit=async()=>{

try{

const userId=localStorage.getItem("userId");

const response=await fetch(
`http://localhost:8080/api/proposal/create/${userId}`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${localStorage.getItem("token")}`
},
body:JSON.stringify(proposalData)
}
);

if(response.ok){

toast.success("Proposal Submitted Successfully");
const data=await response.json();
console.log(data);
setProposalData({
vehicleName:"",
vehicleNumber:"",
manufactureYear:"",
selectedAddOns:""
});
setTimeout(()=>{
nav("/user-dashboard");
},1500);

}else{

toast.error("Proposal Submission Failed");
}

}catch(error){

console.log(error);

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
background:"#f4f7ff"
}}>

<Card style={{
width:"500px",
borderRadius:"15px",
boxShadow:"0px 5px 15px rgba(0,0,0,0.1)"
}}>

<h1 style={{
textAlign:"center",
marginBottom:"30px",
color:"#1E3A8A"
}}>
Create Insurance Proposal
</h1>

<label>Vehicle Name</label>

<Input
size="large"
placeholder="Enter Vehicle Name"
name="vehicleName"
value={proposalData.vehicleName}
onChange={handleChange}
/>

<br/><br/>

<label>Vehicle Number</label>

<Input
size="large"
placeholder="Enter Vehicle Number"
name="vehicleNumber"
value={proposalData.vehicleNumber}
onChange={handleChange}
/>

<br/><br/>

<label>Manufacture Year</label>

<Input
size="large"
type="number"
placeholder="Enter Manufacture Year"
name="manufactureYear"
value={proposalData.manufactureYear}
onChange={handleChange}
/>

<br/><br/>

<label>Select Add-ons</label>

<Select
size="large"
style={{width:"100%"}}
placeholder="Select Add-on"
onChange={handleAddOnChange}
>

<Option value="Zero Depreciation">
Zero Depreciation
</Option>

<Option value="Roadside Assistance">
Roadside Assistance
</Option>

<Option value="Engine Protection">
Engine Protection
</Option>

</Select>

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
Submit Proposal
</Button>

</Card>

</div>

</>

);

};

export default CreateProposal;