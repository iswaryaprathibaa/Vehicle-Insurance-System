import React from "react";
import {Routes,Route} from "react-router-dom";

import Login from "../components/common/Login";
import SignUp from "../components/common/SignUp";
import Home from "../components/Home/home";
import About from "../components/About us/About";
import Contact from "../components/contact/Contact";
import SuccessPage from "../components/contact/SuccessPage";
import UserDashboard from "../components/UserController/UserDashboard";
import OfficerDashboard from "../components/OfficerController/OfficerDashboard";
import CreateProposal from "../components/UserController/Proposal/CreateProposal";
import Policies from "../components/UserController/Proposal/Policies";
import ProposalDetails from "../components/UserController/Proposal/ProposalDetails";
import AllProposals from "../components/OfficerController/AllProposals";
import ReviewProposal from "../components/OfficerController/ReviewProposal";
import ViewQuote from "../components/UserController/ViewQuote";
import PaymentPage from "../components/UserController/PaymentPage";
import CreatePolicy from "../components/OfficerController/CreatePolicy";
import ActivePolicies from "../components/UserController/ActivePolicies";
import PolicyDetails from "../components/UserController/Proposal/PolicyDetails";
import AllClaims from "../components/OfficerController/AllClaims";
import MyClaims from "../components/UserController/Claim/MyClaims";
import CreateClaim from "../components/UserController/Claim/CreateClaim";
import ProtectedRoute from "../Routes/ProtectedRoute";


const Routing=()=>{

return(



<Routes>

    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<SignUp/>}/>
    <Route path="/about" element={<About/>}/>


    <Route path="/contact" element={<Contact/>}/>
    <Route path="/msg" element={<SuccessPage/>}/>

    <Route path="/user-dashboard" element={<ProtectedRoute role="USER"><UserDashboard/></ProtectedRoute>}/>
    <Route path="/create-proposal" element={<ProtectedRoute role="USER"><CreateProposal/></ProtectedRoute>}/>
    <Route path="/policies" element={<ProtectedRoute role="USER"><Policies/></ProtectedRoute>}/>
    <Route path="/details/:id" element={<ProtectedRoute role="USER"><ProposalDetails/></ProtectedRoute>}/>
    <Route path="/viewquote/:proposalId" element={<ProtectedRoute role="USER"><ViewQuote/></ProtectedRoute>}/>
    <Route path="/paymentpage/:proposalId" element={<ProtectedRoute role="USER"><PaymentPage/></ProtectedRoute>}/>
    <Route path="/activepolicies" element={<ProtectedRoute role="USER"><ActivePolicies/></ProtectedRoute>}/>
    <Route path="/policy/:policyId" element={<ProtectedRoute role="USER"><PolicyDetails/></ProtectedRoute>}/>
    <Route path="/create-claim/:policyId" element={<ProtectedRoute role="USER"><CreateClaim/></ProtectedRoute>}/>
    <Route path="/myclaims" element={<ProtectedRoute role="USER"><MyClaims/></ProtectedRoute>}/>


    <Route path="/officer-dashboard" element={<ProtectedRoute role="OFFICER"><OfficerDashboard/></ProtectedRoute>}/>
    <Route path="/allproposals" element={<ProtectedRoute role="OFFICER"><AllProposals/></ProtectedRoute>}/>
    <Route path="/reviewproposal/:id" element={<ProtectedRoute role="OFFICER"><ReviewProposal/></ProtectedRoute>}/>
    <Route path="/create-policy/:proposalId" element={<ProtectedRoute role="OFFICER"><CreatePolicy/></ProtectedRoute>}/>
    <Route path="/allclaims" element={<ProtectedRoute role="OFFICER"><AllClaims/></ProtectedRoute>}/>

</Routes>



);

};

export default Routing;