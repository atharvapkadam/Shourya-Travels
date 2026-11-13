import '../config/env.js';
import {envPath} from '../config/env.js';
import fs from 'node:fs';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import Admin from '../models/Admin.js';
const {MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME='Shourya Travels Administrator'} = process.env;
const issues=[];
if(!fs.existsSync(envPath)) issues.push('backend/.env is missing. Copy backend/.env.example to backend/.env (not .env.txt).');
if(!MONGODB_URI?.trim()) issues.push('MONGODB_URI is missing. For local MongoDB: mongodb://127.0.0.1:27017/shourya_travels');
if(!ADMIN_EMAIL?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ADMIN_EMAIL.trim())) issues.push('ADMIN_EMAIL must be a valid email address. Use the same spelling at login.');
if(!ADMIN_PASSWORD) issues.push('ADMIN_PASSWORD is missing.');
else if(ADMIN_PASSWORD.length<12) issues.push(`ADMIN_PASSWORD has ${ADMIN_PASSWORD.length} characters; use a new private password of at least 12 characters.`);
if(issues.length){console.error('Admin setup stopped:\n- '+issues.join('\n- '));process.exit(1);}
try{
 let secret=process.env.JWT_SECRET||'';
 if(secret.length<32 || secret.includes('replace-with')){
   secret=crypto.randomBytes(48).toString('hex');
   let text=fs.readFileSync(envPath,'utf8');
   text=/^JWT_SECRET=.*$/m.test(text)?text.replace(/^JWT_SECRET=.*$/m,'JWT_SECRET='+secret):text+'\nJWT_SECRET='+secret+'\n';
   fs.writeFileSync(envPath,text,{mode:0o600});
   console.log('Generated a private JWT secret in backend/.env. Restart the backend after setup.');
 }
 await mongoose.connect(MONGODB_URI.trim(),{serverSelectionTimeoutMS:10000});
 const email=ADMIN_EMAIL.trim().toLowerCase();
 const passwordHash=await bcrypt.hash(ADMIN_PASSWORD,12);
 await Admin.findOneAndUpdate({email},{$set:{name:ADMIN_NAME,email,passwordHash,active:true}},{upsert:true,new:true,runValidators:true});
 const stored=await Admin.findOne({email}).select('+passwordHash');
 if(!stored || !await bcrypt.compare(ADMIN_PASSWORD,stored.passwordHash)) throw new Error('Stored password verification failed.');
 console.log(`Admin configured for ${email}`);
 console.log('Stored password hash verified. Restart the backend, then sign in using this email and your .env password.');
}catch(error){console.error('Admin setup failed:',error.message);process.exitCode=1;}finally{await mongoose.disconnect();}
