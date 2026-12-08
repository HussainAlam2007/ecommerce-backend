import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                required: true,
                ref: "product"
            },
            quantity: Number,
            price: Number
        }
    
    ],
    address: {
        fullname: String,
        phone: String,
        addressLine: String,
        city: String,
        province: String,
        postalcode: String
    },
    totalAmount: Number,
    paymentMethod: {
        type: String,
        default: "COD"
    },
    status: {
        type: String,
        default: "placed"
    }
},
   { timestamps:true}

)
const orderModel = mongoose.model("orders", orderSchema)

export default orderModel;