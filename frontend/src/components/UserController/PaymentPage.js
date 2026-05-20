import React,{useEffect,useState} from "react";
import {Card,Descriptions,Button,Select,message} from "antd";
import {useParams,useNavigate} from "react-router-dom";
import {Spin} from "antd";

const {Option}=Select;

const PaymentPage=()=>{

const {proposalId}=useParams();

const nav=useNavigate();

const [quote,setQuote]=useState(null);

const [paymentMethod,setPaymentMethod]=useState("");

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

message.error("Failed To Fetch Quote");
}
};

const handlePayment=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/payment/pay/${quote.id}`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${localStorage.getItem("token")}`
},
body:JSON.stringify({
amount:quote.premiumAmount,
transactionId:"TXN"+Date.now()
})
}
);

if(response.ok){
const data=await response.json();
console.log(data);
message.success("Payment Successful");

setTimeout(()=>{
nav("/user-dashboard");
},1500);

}else{

message.error("Payment Failed");
}

}catch(error){

console.log(error);

message.error("Server Error");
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
Payment
</h1>

<Descriptions bordered column={1}>

<Descriptions.Item label="Quote ID">
{quote.id}
</Descriptions.Item>

<Descriptions.Item label="Premium Amount">
₹ {quote.premiumAmount}
</Descriptions.Item>

<Descriptions.Item label="Valid Until">
{quote.validUntil}
</Descriptions.Item>

</Descriptions>

<br/>

<label>Select Payment Method</label>

<Select
size="large"
style={{width:"100%"}}
placeholder="Choose Payment Method"
onChange={(value)=>setPaymentMethod(value)}
>

<Option value="UPI">UPI</Option>

<Option value="CARD">CARD</Option>

<Option value="NET_BANKING">
NET BANKING
</Option>

</Select>

<br/><br/>

<Button
type="primary"
block
size="large"
onClick={handlePayment}
style={{
background:"#2563EB",
height:"45px"
}}
>
Pay Now
</Button>

</Card>

</div>

);

};

export default PaymentPage;