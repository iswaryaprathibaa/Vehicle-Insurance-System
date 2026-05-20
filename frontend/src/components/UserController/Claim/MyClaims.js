import React,{useEffect,useState} from "react";
import {Card,Table,Tag} from "antd";
import {toast,ToastContainer} from "react-toastify";

const MyClaims=()=>{

const [claims,setClaims]=useState([]);

const userId=localStorage.getItem("userId");

useEffect(()=>{

fetchClaims();

},[]);

const fetchClaims=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/claim/user/${userId}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();

setClaims(data.data);

}catch(error){

console.log(error);

toast.error("Failed To Fetch Claims");
}
};

const columns=[

{
title:"Claim ID",
dataIndex:"id"
},

{
title:"Description",
dataIndex:"description"
},

{
title:"Claim Date",
dataIndex:"claimDate"
},

{
title:"Status",
dataIndex:"status",
render:(status)=>(

<Tag color={
status==="APPROVED"
?"green"
:status==="REJECTED"
?"red"
:"orange"
}>
{status}
</Tag>

)
}

];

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
My Claims
</h1>

<Card>

<Table
columns={columns}
dataSource={claims}
rowKey="id"
/>

</Card>

</div>

</>

);

};

export default MyClaims;