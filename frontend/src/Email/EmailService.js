import emailjs from "@emailjs/browser";

const SERVICE_ID="service_mj2zeev";

const QUOTE_TEMPLATE_ID="template_13ynu1e";

const POLICY_TEMPLATE_ID="template_3qwpwdh";

const PUBLIC_KEY="DJE1bNKm1M-RMHf1i";

export const sendQuoteEmail=(data)=>{

emailjs.send(

SERVICE_ID,
QUOTE_TEMPLATE_ID,

{
user_name:data.name,
user_email:data.email,
amount:data.amount,
valid_until:data.validUntil
},

PUBLIC_KEY

)

.then(()=>{

console.log("Quote Email Sent Successfully");

})

.catch((error)=>{

console.log(error);

});

};

export const sendPolicyEmail=(data)=>{

emailjs.send(

SERVICE_ID,

POLICY_TEMPLATE_ID,

{
user_name:data.name,
user_email:data.email,
policy_name:data.policyName,
end_date:data.endDate
},

PUBLIC_KEY

)

.then(()=>{

console.log("Policy Email Sent Successfully");

})

.catch((error)=>{

console.log(error);

});

};