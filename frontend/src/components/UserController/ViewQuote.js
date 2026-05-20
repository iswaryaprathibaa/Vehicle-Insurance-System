import React,{useEffect,useState} from "react";
import {Card,Descriptions,Button,Tag} from "antd";
import {useParams,useNavigate} from "react-router-dom";
import {toast,ToastContainer} from "react-toastify";
import {Spin} from "antd";
import "react-toastify/dist/ReactToastify.css";

const ViewQuote=()=>{

const {proposalId}=useParams();

const nav=useNavigate();

const [quote,setQuote]=useState(null);

useEffect(()=>{

fetchQuote();

},[]);

const fetchQuote=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/quote/${proposalId}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();

setQuote(data.data);

}catch(error){

console.log(error);

toast.error("Failed To Fetch Quote");
}
};

if(!quote){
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

<Card>

<h1 style={{
marginBottom:"25px",
color:"#1E3A8A"
}}>
Insurance Quote
</h1>

<Descriptions bordered column={1}>

<Descriptions.Item label="Quote ID">
{quote.id}
</Descriptions.Item>

<Descriptions.Item label="Premium Amount">

<Tag color="green">

₹ {quote.premiumAmount}

</Tag>

</Descriptions.Item>

<Descriptions.Item label="Valid Until">
{quote.validUntil}
</Descriptions.Item>

<Descriptions.Item label="Created Date">
{quote.createdAt}
</Descriptions.Item>

</Descriptions>

<br/>

<Button
type="primary"
block
size="large"
style={{
background:"#2563EB",
height:"45px"
}}
onClick={()=>nav(`/paymentpage/${proposalId}`)}
>
Proceed To Payment
</Button>

</Card>

</div>

</>

);

};

export default ViewQuote;