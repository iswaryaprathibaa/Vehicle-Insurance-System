import React,{useEffect,useState} from "react";
import {Card,Table,Tag,Button,message} from "antd";

const AllClaims=()=>{

const [claims,setClaims]=useState([]);

useEffect(()=>{

fetchClaims();

},[]);

const fetchClaims=async()=>{

try{

const response=await fetch(
"http://localhost:8080/api/claim/all",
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

message.error("Failed To Fetch Claims");
}
};

const updateStatus=async(id,status)=>{

try{

const response=await fetch(
`http://localhost:8080/api/claim/status/${id}?status=${status}`,
{
method:"PUT",
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

if(response.ok){

message.success(`Claim ${status}`);

fetchClaims();

}

}catch(error){

console.log(error);

message.error("Failed To Update");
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
},

{
title:"Action",
render:(_,record)=>(

<>

<Button
type="primary"
style={{marginRight:"10px"}}
onClick={()=>updateStatus(record.id,"APPROVED")}
>
Approve
</Button>

<Button
danger
onClick={()=>updateStatus(record.id,"REJECTED")}
>
Reject
</Button>

</>

)
}

];

return(

<div style={{
padding:"40px",
background:"#f4f7ff",
minHeight:"100vh"
}}>

<h1 style={{
marginBottom:"25px",
color:"#1E3A8A"
}}>
All Claims
</h1>

<Card>

<Table
columns={columns}
dataSource={claims}
rowKey="id"
/>

</Card>

</div>

);

};

export default AllClaims;