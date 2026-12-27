import mongoose from 'mongoose';
export default mongoose.model('Media',new mongoose.Schema({data:{type:Buffer,required:true}},{timestamps:true}));
