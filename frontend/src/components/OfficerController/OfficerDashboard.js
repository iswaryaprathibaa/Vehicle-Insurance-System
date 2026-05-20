import React,{useEffect,useState} from "react";
import "../../css/OfficerDashboard.css";
import {useNavigate} from "react-router-dom";

const OfficerDashboard=()=>{

const nav=useNavigate();

const [proposals,setProposals]=useState([]);

const [claims,setClaims]=useState([]);

const [policies,setPolicies]=useState([]);

useEffect(()=>{

fetchProposals();

fetchClaims();

fetchPolicies();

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

setProposals(data.data || []);

}catch(error){

console.log(error);
}
};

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

setClaims(data.data || []);

}catch(error){

console.log(error);
}
};

const fetchPolicies=async()=>{

try{

const response=await fetch(
"http://localhost:8080/api/policy/all",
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

const handleLogout=()=>{

localStorage.clear();

nav("/login");
};

const approvedClaims=claims.filter(
(claim)=>claim.status==="APPROVED"
);

return(

<div className="dashboard">

<div className="sidebar">

<h1 className="logo">
POLICY<span>PRO</span>
</h1>

<ul>

<li onClick={()=>nav("/officer-dashboard")}>
Dashboard
</li>

<li onClick={()=>nav("/allproposals")}>
Proposals
</li>

<li onClick={()=>nav("/allclaims")}>
Claims
</li>

</ul>

<button
className="logout-btn"
onClick={handleLogout}
>
Logout
</button>

</div>

<div className="main-content">

<div className="top-section">

<div>

<h1>
Welcome Officer
</h1>

<p>
Insurance Management Dashboard
</p>

</div>

<div className="profile">

<div className="profile-circle">
OP
</div>

<div>

<h4>Officer Panel</h4>

<p>Administrator</p>

</div>

</div>

</div>

<div className="cards">

<div className="card">

<h3>Total Policies</h3>

<h1>{policies.length}</h1>

<p>Active Insurance Policies</p>

</div>

<div className="card">

<h3>Total Claims</h3>

<h1>{claims.length}</h1>

<p>Claims Raised By Users</p>

</div>

<div className="card">

<h3>Approved Claims</h3>

<h1>{approvedClaims.length}</h1>

<p>Successfully Approved</p>

</div>

<div className="card">

<h3>Total Proposals</h3>

<h1>{proposals.length}</h1>

<p>Insurance Proposals</p>

</div>

</div>

<div className="bottom-section">

<div className="claims-section">

<div className="table-header">

<h2>Recent Proposals</h2>

<button onClick={()=>nav("/allproposals")}>
View All
</button>

</div>

<table>

<thead>

<tr>

<th>Proposal ID</th>

<th>Vehicle Name</th>

<th>Vehicle Number</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{
proposals.slice(0,5).map((proposal,index)=>(

<tr key={index}>

<td>{proposal.id}</td>

<td>{proposal.vehicleName}</td>

<td>{proposal.vehicleNumber}</td>

<td>

<span className={proposal.status.toLowerCase()}>

{proposal.status}

</span>

</td>

</tr>

))
}

</tbody>

</table>

</div>

<div className="actions">

<h2>Quick Actions</h2>

<button onClick={()=>nav("/allproposals")}>
Review Proposals
</button>

<button onClick={()=>nav("/allclaims")}>
Manage Claims
</button>

</div>

</div>

</div>

</div>

);

};

export default OfficerDashboard;