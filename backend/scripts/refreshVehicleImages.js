import '../config/env.js';
import mongoose from 'mongoose';
import Vehicle from '../models/Vehicle.js';
if(!process.env.MONGODB_URI){console.error('Set MONGODB_URI in backend/.env first.');process.exit(1);}
const items=[
 {name:'Maruti Suzuki Ertiga (AC)',image:'/images/ertiga-studio.jpg',seats:6,description:'Air-conditioned family travel with room to settle in and enjoy the journey.'},
 {name:'Mahindra (AC)',image:'/images/mahindra-kuv.jpg',seats:4,description:'Comfortable, air-conditioned travel for smaller groups and everyday journeys.'}
];
try{
 await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000});
 for(const {name,image,seats,description} of items){
  await Vehicle.updateOne({name},{$set:{image},$setOnInsert:{name,seats,description,ac:true,available:true,pricingMode:'quote'}},{upsert:true,runValidators:true});
  console.log(`${name}: ${image}`);
 }
 console.log('Both vehicle images updated. Existing pricing and availability were preserved. Refresh the browser.');
}catch(error){console.error(error.message);process.exitCode=1;}finally{await mongoose.disconnect();}
