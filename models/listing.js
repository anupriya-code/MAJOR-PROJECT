const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        filename:{type:String},
        url:{type:String,
        default:"https://images.unsplash.com/photo-1519865885898-a54a6f2c7eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8Mnx8c3BsYXNofHwwfHx8fDE2MjIxODE4NDA&ixlib=rb-1.2.1&q=80&w=1080",  //when image is null or undefined
        set:(v)=>v===""?"https://images.unsplash.com/photo-1519865885898-a54a6f2c7eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MXxzZWFyY2h8Mnx8c3BsYXNofHwwfHx8fDE2MjIxODE4NDA&ixlib=rb-1.2.1&q=80&w=1080":v, //when image link is empty
        }
    },
    price:Number,
    location:String,
    country:String,
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;