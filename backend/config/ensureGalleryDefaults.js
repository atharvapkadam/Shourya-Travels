import mongoose from 'mongoose';
import Gallery from '../models/Gallery.js';
import gallery from '../data/galleryDefaults.js';
export async function ensureGalleryDefaults(){
 const migrations=mongoose.connection.collection('app_migrations');
 const key='persist-gallery-defaults-v1';
 if(await migrations.findOne({_id:key}))return;
 // Upsert, never delete uploads. Run once so later intentional deletions stay deleted.
 for(let i=0;i<gallery.length;i++){
  const row=gallery[i];
  const previous=await Gallery.findOne({$or:[{title:row.title},{image:row.image,category:row.category}]});
  if(!previous) await Gallery.create({...row,createdAt:new Date(Date.UTC(2020,0,1,0,0,i))});
 }
 await migrations.updateOne({_id:key},{$set:{completedAt:new Date()}},{upsert:true});
 console.log('Gallery defaults preserved in MongoDB. New uploads are appended.');
}
