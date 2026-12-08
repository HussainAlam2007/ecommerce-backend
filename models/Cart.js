import mongoose from "mongoose"

const cartschema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "customersdatas",
        required: true
    },
    items: [
        {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "products",
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            default: 1
  
              }  
                }
    ]
})

const Cart = mongoose.model("carts", cartschema)

export default Cart;
