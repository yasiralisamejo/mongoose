const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/ecommerce")


const ProductSchema= new  mongoose.Schema({
    name : String,
    color :String,
    price: Number,
    brand :String,
    stoke: Number,


})


const read = async (req , resp )=>{
    let ProductModel = mongoose.model("market", ProductSchema)
    let data = await ProductModel.find(    )
    console.log(data)
}


read()