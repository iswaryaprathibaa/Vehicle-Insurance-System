import React,{useEffect,useState} from "react";
import {Card,Table,Tag} from "antd";
import {toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const Policies=()=>{
let nav=useNavigate();
const [policies,setPolicies]=useState([]);

useEffect(()=>{

fetchPolicies();

},[]);

const fetchPolicies=async()=>{

try{

const userId=localStorage.getItem("userId");

const response=await fetch(
`http://localhost:8080/api/proposal/user/${userId}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();
setPolicies(data.data);

}catch(error){
console.log(error);
toast.error("Failed To Fetch Policies");
}
};

const columns=[

{
title:"Proposal Id",
dataIndex:"id"
},

{
title:"Vehicle Name",
dataIndex:"vehicleName"
},

{
title:"Vehicle Number",
dataIndex:"vehicleNumber"
},

{
title:"Manufacture Year",
dataIndex:"manufactureYear"
},

{
title:"Status",
dataIndex:"status",
render:(status)=>(

<Tag color={
status==="ACTIVE"
?"green"
:status==="QUOTE_GENERATED"
?"blue"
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
My Policies
</h1>

<Card>

<Table
columns={columns}
dataSource={policies}
rowKey="id"
onRow={(record)=>({
onClick:()=>nav(`/details/${record.id}`)
})}
/>

</Card>

</div>

</>

);

};

export default Policies;