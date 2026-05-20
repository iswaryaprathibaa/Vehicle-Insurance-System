import React,{useEffect,useState} from "react";
import {Card,Table,Tag,Button} from "antd";
import {useNavigate} from "react-router-dom";
import {ToastContainer,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ActivePolicies=()=>{

const [policies,setPolicies]=useState([]);

const nav=useNavigate();

const userId=localStorage.getItem("userId");

useEffect(()=>{

fetchPolicies();

},[]);

const fetchPolicies=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/policy/user/${userId}`,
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
title:"Policy Name",
dataIndex:"name"
},

{
title:"Vehicle Type",
dataIndex:"vehicleType"
},

{
title:"Coverage Type",
dataIndex:"coverageType"
},

{
title:"Base Price",
dataIndex:"basePrice",
render:(price)=>`₹ ${price}`
},

{
title:"Start Date",
dataIndex:"startDate"
},

{
title:"End Date",
dataIndex:"endDate"
},

{
title:"Status",
dataIndex:"status",
render:(status)=>(

<Tag color={status==="ACTIVE"?"green":"red"}>
{status}
</Tag>

)
},

{
title:"Action",
render:(_,record)=>(

<Button
type="primary"
onClick={()=>nav(`/policy/${record.id}`)}
>
View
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
My Policies
</h1>

<Card>

<Table
columns={columns}
dataSource={policies}
rowKey="id"
/>

</Card>

</div>

</>

);

};

export default ActivePolicies;