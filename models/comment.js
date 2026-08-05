 const {Schema,model}=require('mongoose');
const { schema } = require('./usermodel');
 const commentSchema=new Schema({
    content:{
        type:String,
        required:true,
    },
    blogId:{
        type:Schema.Types.ObjectId,
        ref:'blog'
    },
    createdby:{
        type:Schema.Types.ObjectId,
        ref:'user'
    },

 },{
    timestamps:true
 })
 const comment=model('commment',commentSchema)
 module.exports=comment;