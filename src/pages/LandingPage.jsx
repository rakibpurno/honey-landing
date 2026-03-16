import React, {useState} from "react";

import Navbar from "../components/Header"
import Hero from "../components/Hero"
import ProductDetails from "../components/ProductDetails"
import BillingForm from "../components/BillingForm"
import Shipping from "../components/Shipping"
import OrderSummary from "../components/OrderSummary"

export default function LandingPage(){

const [shipping,setShipping] = useState(70)

return(

<div>

<Navbar/>

<Hero/>

<ProductDetails/>

<div id="order-section">

<BillingForm/>

<Shipping setShipping={setShipping}/>

<OrderSummary shipping={shipping}/>

</div>

</div>

)

}