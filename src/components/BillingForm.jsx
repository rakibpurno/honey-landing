import React from "react";

export default function BillingForm(){

return(

<div className="billing">

<h2>BILLING & SHIPPING</h2>

<label>আপনার নাম *</label>
<input placeholder="আপনার নাম লিখুন"/>

<label>মোবাইল নাম্বার *</label>
<input placeholder="আপনার ফোন নাম্বার দিন"/>

<label>আপনার ঠিকানা *</label>
<textarea placeholder="আপনার ঠিকানা লিখুন"></textarea>

<label>Order Notes</label>
<textarea placeholder="Special notes for delivery"></textarea>

</div>

)

}