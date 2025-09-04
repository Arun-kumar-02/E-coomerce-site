import mongoose from "mongoose";

const cardProductSchema = new mongoose.Schema({
    productId : {
        type : mongoose.Schema.objectId,
        ref : 'product'
    },
    quantity : {
        type : Number,
        default : null
    },
    userId : {
        type : mongoose.Schema.objectId,
        ref : 'User'
    }
},{timestamps : true})

const CardProductModel = mongoose.model('cardProduct', cardProductSchema)

export default CardProductModel