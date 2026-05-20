import React from "react";
import {
Form,
Input,
Button,
Select,
DatePicker,
Card
} from "antd";
import { useNavigate } from "react-router-dom";

const ContactForm=()=>{
    let nav=useNavigate();

const [form]=Form.useForm();

const onFinish=(values)=>{

console.log(values);
nav("/msg");

};

return(

<div
style={{
display:"flex",
justifyContent:"center",
padding:"50px",
backgroundColor:"#f5f5f5"
}}
>

<Card
style={{
width:"700px",
borderRadius:"15px",
boxShadow:"0px 5px 15px rgba(0,0,0,0.1)"
}}
>



<Form
form={form}
layout="vertical"
onFinish={onFinish}
>

<Form.Item
label="Full Name"
name="name"
rules={[
{
required:true,
message:"Please enter your name"
}
]}
>

<Input
size="large"
placeholder="Enter Full Name"
/>

</Form.Item>

<Form.Item
label="Email Address"
name="email"
rules={[
{
required:true,
message:"Please enter email"
}
]}
>

<Input
size="large"
placeholder="Enter Email"
/>

</Form.Item>

<Form.Item
label="Phone Number"
name="phone"
rules={[
{
required:true,
message:"Please enter phone number"
}
]}
>

<Input
size="large"
placeholder="Enter Phone Number"
/>

</Form.Item>

<Form.Item
label="Insurance Type"
name="insurance"
rules={[
{
required:true,
message:"Please select insurance type"
}
]}
>

<Select
size="large"
placeholder="Select Insurance Type"
options={[
{
label:"Car Insurance",
value:"car"
},
{
label:"Bike Insurance",
value:"bike"
},
{
label:"Commercial Vehicle",
value:"commercial"
}
]}
/>

</Form.Item>

<Form.Item
label="Preferred Contact Date"
name="date"
>

<DatePicker
size="large"
style={{width:"100%"}}
/>

</Form.Item>

<Form.Item
label="Message"
name="message"
rules={[
{
required:true,
message:"Please enter message"
}
]}
>

<Input.TextArea
rows={5}
placeholder="Enter your message"
/>

</Form.Item>

<Form.Item>

<Button
type="primary"
htmlType="submit"
size="large"
block
style={{
backgroundColor:"#2F4F9F",
height:"50px",
fontWeight:"600"
}}
>
Submit
</Button>


</Form.Item>

</Form>

</Card>

</div>

);

};

export default ContactForm;