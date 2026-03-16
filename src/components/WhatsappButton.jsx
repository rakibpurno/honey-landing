import React from "react";

export default function WhatsappButton(){

const message = encodeURIComponent(
"Hello, I want to order Blackseed Flower Honey 2KG"
)

const phone = "8801765890646"

const link = `#`

return(

<a
href={link}
className="whatsapp-btn"
target="_blank"
rel="noreferrer"
>

WhatsApp

</a>

)

}