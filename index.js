const mongoose= require("mongoose");

mongoose.connect("mongodb://localhost:27017/ecommerce")

const ProductSchema= new mongoose.Schema({
    name :String,
    color: String,
    price :Number,
    brand:String,
    stock : Number,



})

const insert = async (req ,resp) => {
    let ProductModel = mongoose.model("market", ProductSchema);
    let result = await ProductModel.insertMany([
        {
            name: "hoodie",
            color: "black",
            price: 4000,
            brand: "outfitters",
            stock: 20,
        },
        {
            name: "t-shirt",
            color: "white",
            price: 2000,
            brand: "nike",
            stock: 50,
        },
        {
            name: "jeans",
            color: "blue",
            price: 3500,
            brand: "levis",
            stock: 30,
        }
    ]);
    console.log(result);

    
}


insert()