import React, {useState} from "react";
import honey from "../assets/images/honey.png";

export default function OrderSummary({shipping}){

const productPrice = 1800
const [qty,setQty] = useState(1)

const subtotal = productPrice * qty
const total = subtotal + shipping

const increaseQty = ()=>{
setQty(qty + 1)
}

const decreaseQty = ()=>{
if(qty > 1){
setQty(qty - 1)
}
}

return(

<div className="order-summary">

<h2>Your Order</h2>

<div className="product-row">

<img src={honey} alt="product"/>

<div className="product-info">

<p>কালোজিরা ফুলের মধু – 2KG</p>

<div className="qty-box">

<button onClick={decreaseQty}>-</button>

<span>{qty}</span>

<button onClick={increaseQty}>+</button>

</div>

</div>

<p>{subtotal}৳</p>

</div>

<hr/>

<div className="price-row">
<p>Subtotal</p>
<p>{subtotal}৳</p>
</div>

<div className="price-row">
<p>Total</p>
<p>{total}৳</p>
</div>

<div className="payment">
<b>Cash on delivery</b>
<p>Pay with cash upon delivery</p>
</div>

<button className="confirm-btn">
অর্ডার কনফার্ম করুন {total}৳
</button>

</div>

)

}