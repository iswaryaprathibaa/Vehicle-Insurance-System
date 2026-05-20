import React,{useEffect,useState} from "react";
import {Layout,Drawer,Menu,Button,Card,Row,Col,Statistic,Table,Tag} from "antd";

import {
MenuOutlined,
HomeOutlined,
FileTextOutlined,
SafetyCertificateOutlined,
AlertOutlined,
CarOutlined,
LogoutOutlined
} from "@ant-design/icons";

import {useNavigate} from "react-router-dom";

const {Header,Content}=Layout;

const UserDashboard=()=>{

const nav=useNavigate();

const [open,setOpen]=useState(false);

const [policies,setPolicies]=useState([]);
const [claims,setClaims]=useState([]);
const [proposals,setProposals]=useState([]);

const userId=localStorage.getItem("userId");

useEffect(()=>{
fetchPolicies();
fetchClaims();
fetchProposals();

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

setPolicies(data.data || []);

}catch(error){

console.log(error);
}
};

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

setClaims(data.data || []);

}catch(error){

console.log(error);
}
};

const fetchProposals=async()=>{

try{

const response=await fetch(
`http://localhost:8080/api/proposal/user/${userId}`,
{
headers:{
Authorization:`Bearer ${localStorage.getItem("token")}`
}
}
);

const data=await response.json();

setProposals(data.data || []);

}catch(error){

console.log(error);
}
};

const handleLogout=()=>{

localStorage.clear();

nav("/login");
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
title:"Status",
dataIndex:"status",
render:(status)=>(

<Tag color={
status==="ACTIVE"
?"green"
:"orange"
}>
{status}
</Tag>

)
},

{
title:"End Date",
dataIndex:"endDate"
}

];

return(

<Layout style={{minHeight:"100vh"}}>

<Header style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#1E3A8A"
}}>

<div style={{
display:"flex",
alignItems:"center",
gap:"15px"
}}>

<Button
type="text"
icon={<MenuOutlined style={{
color:"white",
fontSize:"22px"
}}/>}
onClick={()=>setOpen(true)}
/>

<h2 style={{
color:"white",
margin:"0"
}}>
POLICYPRO
</h2>

</div>

<Button
type="primary"
danger
icon={<LogoutOutlined/>}
onClick={handleLogout}
>
Logout
</Button>

</Header>

<Drawer
title="User Menu"
placement="left"
open={open}
onClose={()=>setOpen(false)}
>

<Menu
mode="vertical"
items={[

{
key:"1",
icon:<HomeOutlined/>,
label:"Dashboard",
onClick:()=>{
nav("/user-dashboard");
setOpen(false);
}
},

{
key:"2",
icon:<CarOutlined/>,
label:"Apply Insurance",
onClick:()=>{
nav("/create-proposal");
setOpen(false);
}
},

{
key:"3",
icon:<FileTextOutlined/>,
label:"My Proposals",
onClick:()=>{
nav("/policies");
setOpen(false);
}
},

{
key:"4",
icon:<SafetyCertificateOutlined/>,
label:"Active Policies",
onClick:()=>{
nav("/activepolicies");
setOpen(false);
}
},

{
key:"5",
icon:<AlertOutlined/>,
label:"My Claims",
onClick:()=>{
nav("/myclaims");
setOpen(false);
}
}

]}
/>

</Drawer>

<Content style={{
padding:"35px",
background:"#f4f7ff"
}}>

<div style={{marginBottom:"35px"}}>

<h1 style={{
fontSize:"34px",
marginBottom:"8px",
color:"#1E3A8A"
}}>
Welcome Back 👋
</h1>

<p style={{
fontSize:"17px",
color:"gray"
}}>
Manage your vehicle insurance system easily.
</p>

</div>

<Row gutter={[20,20]}>

<Col xs={24} sm={12} md={8}>
<Card>
<Statistic
title="Total Policies"
value={policies.length}
prefix={<SafetyCertificateOutlined/>}
/>
</Card>
</Col>

<Col xs={24} sm={12} md={8}>
<Card>
<Statistic
title="Total Claims"
value={claims.length}
prefix={<AlertOutlined/>}
/>
</Card>
</Col>

<Col xs={24} sm={12} md={8}>
<Card>
<Statistic
title="Total Proposals"
value={proposals.length}
prefix={<FileTextOutlined/>}
/>
</Card>
</Col>

</Row>

<div style={{marginTop:"45px"}}>

<h2 style={{
marginBottom:"20px",
color:"#1E3A8A"
}}>
Quick Actions
</h2>

<Row gutter={[20,20]}>

<Col xs={24} sm={12} md={8}>

<Button
type="primary"
block
size="large"
style={{
background:"#2563EB",
height:"50px"
}}
onClick={()=>nav("/create-proposal")}
>
Apply Insurance
</Button>

</Col>

<Col xs={24} sm={12} md={8}>

<Button
block
size="large"
style={{
height:"50px",
borderColor:"#2563EB",
color:"#2563EB"
}}
onClick={()=>nav("/activepolicies")}
>
View Policies
</Button>

</Col>

<Col xs={24} sm={12} md={8}>

<Button
block
size="large"
style={{
height:"50px",
borderColor:"#2563EB",
color:"#2563EB"
}}
onClick={()=>nav("/myclaims")}
>
My Claims
</Button>

</Col>

</Row>

</div>

<div style={{marginTop:"50px"}}>

<h2 style={{
marginBottom:"20px",
color:"#1E3A8A"
}}>
Recent Policies
</h2>

<Card>

<Table
columns={columns}
dataSource={policies}
pagination={false}
rowKey="id"
/>

</Card>

</div>

</Content>

</Layout>

);

};

export default UserDashboard;