export default function Shipping({setShipping}){

return(

<div className="shipping">

<h3>Shipping</h3>

<label className="ship-option">
<input
type="radio"
name="ship"
onChange={()=>setShipping(60)}
/>
Inside Dhaka
<span>60৳</span>
</label>

<label className="ship-option">
<input
type="radio"
name="ship"
defaultChecked
onChange={()=>setShipping(70)}
/>
Sub Dhaka
<span>70৳</span>
</label>

<label className="ship-option">
<input
type="radio"
name="ship"
onChange={()=>setShipping(100)}
/>
Outside Dhaka
<span>100৳</span>
</label>

</div>

)

}