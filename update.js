const mongoose = require("mongoose")


mongoose.connect("mongodb://localhost:27017/ecommerce")


const ProductSchema =  new mongoose.Schema({
    name:String,
    color :String,
    price : Number,
    brand : String,
    stock : String,

})

const update = async (req , resp)=>{
    let data = mongoose.model("market", ProductSchema)
    let result = await data.updateOne(
        {name: "t-shirt"} ,
        {$set : {stock:5} }

    );
    console.log(result)
}

update()