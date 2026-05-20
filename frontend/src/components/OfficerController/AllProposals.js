import React,{useEffect,useState} from "react";
import {Card,Table,Tag,Button} from "antd";
import {useNavigate} from "react-router-dom";
import {toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AllProposals=()=>{

const [proposals,setProposals]=useState([]);

const nav=useNavigate();

useEffect(()=>{

fetchProposals();

},[]);

const fetchProposals=async()=>{

try{

const response=await fetch(
"http://localhost:8080/api/proposal/all",
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();

setProposals(data.data);

}catch(error){
console.log(error);
toast.error("Failed To Fetch Proposals");
}
};

const columns=[

{
title:"Proposal ID",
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
status==="QUOTE_GENERATED"
?"blue"
:status==="REJECTED"
?"red"
:status==="PAYMENT_SUCCESS"
?"green":"orange"
}>
{status}
</Tag>

)
},

{
title:"Action",
render:(_,record)=>(

<Button
type="primary"
onClick={()=>nav(`/reviewproposal/${record.id}`)}
>
Review
</Button>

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
All Proposals
</h1>

<Card>

<Table
columns={columns}
dataSource={proposals}
rowKey="id"
/>

</Card>

</div>

</>

);

};

export default AllProposals;