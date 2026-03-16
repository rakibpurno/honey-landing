import React from "react";
import honey from "../assets/images/honey.png";

export default function Hero(){

const scrollToOrder = ()=>{
const section = document.getElementById("order-section")
section.scrollIntoView({behavior:"smooth"})
}

return(

<div className="hero-section">

<h1 className="hero-title">
কালোজিরা ফুলের মধু (Premium Blackseed Flower Honey) – 2KG
</h1>

<div className="hero-container">

<div className="hero-left">
<img src={honey} alt="Honey"/>
</div>

<div className="hero-right">

<h2>
কালোজিরা ফুলের মধু (Premium Blackseed Flower Honey) – 2KG
</h2>

<p className="hero-price">
মূল্যঃ ১৮০০ টাকা
</p>

<button className="hero-order-btn" onClick={scrollToOrder}>
🛒 অর্ডার করতে ক্লিক করুন
</button>

</div>

</div>

</div>

)

}