import mongoose from "mongoose";

const adressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "customersdatas"
    },
    
        fullName: String,
        Phone: String,
        adressline: String,
        city: String,
        provine: String,
        postalcode: String
},
{timestamps: true}

)

const modelAddress = mongoose.model("addresses", adressSchema)

export default modelAddress;
