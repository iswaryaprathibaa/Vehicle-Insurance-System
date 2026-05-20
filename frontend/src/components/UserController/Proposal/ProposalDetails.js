import React,{useEffect,useState} from "react";
import {Card,Descriptions,Tag,Spin} from "antd";
import {Button} from "antd";
import {useNavigate, useParams} from "react-router-dom";
import {toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProposalDetails=()=>{
let nav=useNavigate();
let[loading,setLoading]=useState(true);
const {id}=useParams();

const [proposal,setProposal]=useState(null);


useEffect(()=>{

fetchProposal();

},[]);

const fetchProposal=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/proposal/${id}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();
setProposal(data.data);

}catch(error){

console.log(error);

toast.error("Failed To Fetch Proposal");

}finally{
setLoading(false);
}
};

if(loading){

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

return(

<>

<ToastContainer position="top-right" autoClose={3000} theme="colored"/>

<div style={{
padding:"40px",
background:"#f4f7ff",
minHeight:"100vh"
}}>

<h1 style={{
marginBottom:"25px",
color:"#1E3A8A"
}}>
Proposal Details
</h1>

<Card>

<Descriptions bordered column={1}>

<Descriptions.Item label="Proposal ID">
{proposal.id}
</Descriptions.Item>

<Descriptions.Item label="Vehicle Name">
{proposal.vehicleName}
</Descriptions.Item>

<Descriptions.Item label="Vehicle Number">
{proposal.vehicleNumber}
</Descriptions.Item>

<Descriptions.Item label="Manufacture Year">
{proposal.manufactureYear}
</Descriptions.Item>

<Descriptions.Item label="Selected Add-ons">
{proposal.selectedAddOns}
</Descriptions.Item>

<Descriptions.Item label="Created At">
{proposal.createdAt}
</Descriptions.Item>

<Descriptions.Item label="Proposal Status">

<Tag color={
proposal.status==="ACTIVE"
?"green"
:proposal.status==="QUOTE_GENERATED"
?"blue"
:proposal.status==="REJECTED"
?"red"
:"orange"
}>
{proposal.status}
</Tag>

</Descriptions.Item>

</Descriptions>
<br/>

{
proposal.status==="QUOTE_GENERATED" && (

<Button
type="primary"
block
size="large"
style={{
background:"#2563EB",
height:"45px"
}}
onClick={()=>nav(`/viewquote/${proposal.id}`)}
>
View Quote
</Button>

)
}

</Card>

</div>

</>

);

};

export default ProposalDetails;