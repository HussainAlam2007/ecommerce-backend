import mongoose from "mongoose";

const adressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "customersdatas"
    },
    
        fullName: String,
        phone: String,
        addressLine: String,
        city: String,
        province: String,
        postalcode: String
},
{timestamps: true}

)

const modelAddress = mongoose.model("addresses", adressSchema)

export default modelAddress;
