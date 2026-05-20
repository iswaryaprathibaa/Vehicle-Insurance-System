import React,{useEffect,useState} from "react";
import {Card,Descriptions,Input,Button,DatePicker} from "antd";
import {useParams,useNavigate} from "react-router-dom";
import {toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {sendQuoteEmail} from "../../Email/EmailService.js"
import {Spin} from "antd";
import dayjs from "dayjs";

const ReviewProposal=()=>{

const {id}=useParams();

const nav=useNavigate();

const [proposal,setProposal]=useState(null);

const [quoteData,setQuoteData]=useState({
premiumAmount:"",
validUntil:""
});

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
}
};

const handleChange=(e)=>{

setQuoteData({
...quoteData,
[e.target.name]:e.target.value
});
};

const handleDateChange=(date,dateString)=>{

setQuoteData({
...quoteData,
validUntil:dateString
});
};

const handleGenerateQuote=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/quote/generate/${id}`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${localStorage.getItem("token")}`
},
body:JSON.stringify(quoteData)
}
);

if(response.ok){
console.log(proposal);
sendQuoteEmail({

name:"Customer",

email:localStorage.getItem("email"),

amount:quoteData.premiumAmount,

validUntil:quoteData.validUntil

});

toast.success("Quote Generated Successfully");

setTimeout(()=>{
nav("/allproposals");
},1500);

}else{

toast.error("Quote Generation Failed");

}

}catch(error){

console.log(error);
toast.error("Server Error");

}
};

if(!proposal){
    return(
<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh"
}}>

<Spin size="large"/>

</div>);
}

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
Review Proposal
</h1>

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

<Descriptions.Item label="Current Status">
{proposal.status}
</Descriptions.Item>

</Descriptions>

<br/>

<label>Premium Amount</label>

<Input
size="large"
type="number"
placeholder="Enter Premium Amount"
name="premiumAmount"
value={quoteData.premiumAmount}
onChange={handleChange}
/>

<br/><br/>

<label>Quote Valid Until</label>

<DatePicker
size="large"
style={{width:"100%"}}
disabledDate={(current)=>
current && current < dayjs().endOf("day")
}
onChange={handleDateChange}
/>

<br/><br/>

<Button
type="primary"
block
size="large"
onClick={handleGenerateQuote}
style={{
background:"#2563EB",
height:"45px"
}}
>
Generate Quote
</Button>
<br/>

{
proposal.status==="PAYMENT_SUCCESS" && (

<Button
block
size="large"
style={{
marginTop:"15px",
height:"45px"
}}
onClick={()=>nav(`/create-policy/${proposal.id}`)}
>
Activate Policy
</Button>

)
}

</Card>

</div>

</>

);

};

export default ReviewProposal;