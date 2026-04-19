const mongoose= require("mongoose");

mongoose.connect("mongodb://localhost:27017/ecommerce")


let ProductSkeema= new mongoose.Schema({
    name:String,
    color: String,
    price: Number,
    brand : String,
    stoke : Number,
})


let deleteData= async  (req, resp)=>{
    let data = mongoose.model("markets" ,ProductSkeema);
    let result = await data.deleteOne(
        {_id : '69e1f769c7df7acded25e919'}
    )
    console.log(result)
}

deleteData()