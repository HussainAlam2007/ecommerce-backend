import mongoose from "mongoose"

const customerschema = new mongoose.Schema({
    name:{ type: String,
        required: true
    },
    email: {type: String,required: true, unique: true},
    password: { type: String,
        required: true
    }
},
{timestamps: true}

)

const usermodel = mongoose.model("customersdatas",customerschema)

export default usermodel;