import React,{useEffect,useState} from "react";
import {Card,Descriptions,Tag,Button} from "antd";
import {Spin} from "antd";
import {useParams,useNavigate} from "react-router-dom";
import {ToastContainer,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import jsPDF from "jspdf";

const PolicyDetails=()=>{

const {policyId}=useParams();

const nav=useNavigate();

const [policy,setPolicy]=useState(null);

useEffect(()=>{

fetchPolicy();

},[]);

const fetchPolicy=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/policy/${policyId}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();

setPolicy(data.data);

}catch(error){

console.log(error);

toast.error("Failed To Fetch Policy");
}
};

if(!policy){
return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh"
}}>

<Spin size="large"/>

</div>

);
}

const downloadPolicy=()=>{
const doc=new jsPDF();
doc.setFontSize(20);
doc.text("POLICYPRO INSURANCE",60,20);
doc.setFontSize(14);
doc.text(`Policy ID: ${policy.id}`,20,50);
doc.text(`Policy Name: ${policy.name}`,20,65);
doc.text(`Vehicle Type: ${policy.vehicleType}`,20,80);
doc.text(`Coverage Type: ${policy.coverageType}`,20,95);
doc.text(`Base Price: Rs. ${policy.basePrice}`,20,110);
doc.text(`Start Date: ${policy.startDate}`,20,125);
doc.text(`End Date: ${policy.endDate}`,20,140);
doc.text(`Status: ${policy.status}`,20,155);
doc.text("Thank You For Choosing POLICYPRO",20,190);
doc.save(`Policy_${policy.id}.pdf`);

};
return(

<>

<ToastContainer position="top-right" autoClose={3000} theme="colored"/>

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
Policy Details
</h1>

<Descriptions bordered column={1}>

<Descriptions.Item label="Policy ID">
{policy.id}
</Descriptions.Item>

<Descriptions.Item label="Policy Name">
{policy.name}
</Descriptions.Item>

<Descriptions.Item label="Vehicle Type">
{policy.vehicleType}
</Descriptions.Item>

<Descriptions.Item label="Coverage Type">
{policy.coverageType}
</Descriptions.Item>

<Descriptions.Item label="Base Price">
₹ {policy.basePrice}
</Descriptions.Item>

<Descriptions.Item label="Description">
{policy.description}
</Descriptions.Item>

<Descriptions.Item label="Add Ons">
{policy.addOns}
</Descriptions.Item>

<Descriptions.Item label="Start Date">
{policy.startDate}
</Descriptions.Item>

<Descriptions.Item label="End Date">
{policy.endDate}
</Descriptions.Item>

<Descriptions.Item label="Status">

<Tag color="green">

{policy.status}

</Tag>

</Descriptions.Item>

</Descriptions>

<br/>

<Button
type="primary"
onClick={()=>nav("/activepolicies")}
style={{
background:"#2563EB"
}}
>
Back To Policies
</Button>
<Button
type="primary"
onClick={downloadPolicy}
style={{
marginLeft:"10px",
background:"green"
}}
>
Download Policy
</Button>
<Button
type="primary"
danger
onClick={()=>nav(`/create-claim/${policy.id}`)}
style={{marginLeft:"10px"}}
>
Raise Claim
</Button>

</Card>

</div>

</>

);

};

export default PolicyDetails;