import {HttpError} from './async.js';
export function vehicleInput(body, file, creating=false) {
 const out={};
 for(const k of ['name','description','priceNote','pricingMode']) {
  if(body[k]!==undefined) {
   if(typeof body[k]!=='string') throw new HttpError(400, `${k} must be text.`);
   out[k]=body[k].trim();
  }
 }
 for(const k of ['ac','available','featured']) {
  if(body[k]!==undefined){
   if(![true,false,'true','false'].includes(body[k]))throw new HttpError(400, `${k} must be true or false.`);
   out[k]=body[k]===true||body[k]==='true';
  }
 }
 if(body.seats!==undefined){out.seats=Number(body.seats);if(!Number.isInteger(out.seats)||out.seats<1||out.seats>30)throw new HttpError(400,'Seats must be an integer between 1 and 30.');}
 if(body.price!==undefined){out.price=body.price===''||body.price===null?null:Number(body.price);if(out.price!==null&&(!Number.isFinite(out.price)||out.price<0))throw new HttpError(400,'Price must be a non-negative number.');}
 if(file)out.image=`/uploads/${file.filename}`;
 else if(body.image!==undefined){
  if(typeof body.image!=='string')throw new HttpError(400,'Image must be uploaded as a file using multipart/form-data.');
  if(body.image.trim())out.image=body.image.trim();
 }
 if(creating&&!out.image)out.image='';
 if(out.pricingMode==='fixed'&&creating&&out.price==null)throw new HttpError(400,'Enter a price for configured pricing.');
 return out;
}
