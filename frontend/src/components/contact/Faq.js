import React from "react";
import {Collapse} from "antd";

const {Panel}=Collapse;

const Faq=()=>{

return(

<div
style={{
padding:"60px",
backgroundColor:"#f5f5f5"
}}
>

<h1
style={{
textAlign:"center",
color:"#2F4F9F",
marginBottom:"40px"
}}
>
Frequently Asked Questions
</h1>

<Collapse
accordion
style={{
maxWidth:"900px",
margin:"0 auto"
}}
>

<Panel
header="How can I apply for vehicle insurance?"
key="1"
>

<p>
You can apply for insurance by creating an account, selecting your preferred policy plan, and submitting your vehicle details through our online portal.
</p>

</Panel>

<Panel
header="How do I submit an insurance claim?"
key="2"
>

<p>
After logging into your account, navigate to the Claims section, upload the required documents, and submit your claim request for verification.
</p>

</Panel>

<Panel
header="How long does claim approval take?"
key="3"
>

<p>
Most claims are processed within 3 to 5 business days after successful document verification and policy validation.
</p>

</Panel>
<Panel
header="Do I have to submit Documents for verfication?"
key="4"
>

<p>
    Yes.For initial Processing,we require Documents for verification and if in case there is need for further additional documents,you will be alerted from our Team's side
</p>

</Panel>

</Collapse>

</div>

);

};

export default Faq;