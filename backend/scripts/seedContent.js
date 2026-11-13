import '../config/env.js';
import mongoose from 'mongoose';
import Vehicle from '../models/Vehicle.js';
import Service from '../models/Service.js';
import Gallery from '../models/Gallery.js';
const uri = process.env.MONGODB_URI;
if (!uri) { console.error('Set MONGODB_URI in backend/.env'); process.exit(1); }

const cityNight='https://upload.wikimedia.org/wikipedia/commons/3/38/Kolhapur_at_night_from_Rankala.jpg';
const lake='https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Rankala_Kolhapur.jpg/1280px-Rankala_Kolhapur.jpg';
const temple='https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Entrance_of_Mahalaxmi_temple%2C_Kolhapur.JPG/960px-Entrance_of_Mahalaxmi_temple%2C_Kolhapur.JPG';
const vehicles=[
 {name:'Maruti Suzuki Ertiga (AC)',seats:6,ac:true,description:'Air-conditioned family travel with room to settle in and enjoy the journey.',image:'/images/ertiga-studio.jpg',available:true,pricingMode:'quote',priceNote:'Request a quotation',featured:true},
 {name:'Mahindra (AC)',seats:4,ac:true,description:'Comfortable, air-conditioned travel for smaller groups and everyday journeys.',image:'/images/mahindra-kuv.jpg',available:true,pricingMode:'quote',priceNote:'Request a quotation',featured:true}
];
const destinations=['Mahalaxmi Temple','Jyotiba','Panhala','Narasobawadi','Kopeshwar Mandir, Khidrapur','Rankala Lake','Mini Goa – Kagal'];
const services=[
 {title:'Kolhapur Darshan',description:'Discover Kolhapur landmarks, temples and scenic stops with a journey planned around your pace.',destinations,sortOrder:1,image:temple},
 {title:'Kolhapur to Any Airport',description:'Plan a comfortable transfer from Kolhapur to the airport destination that fits your itinerary.',sortOrder:2,image:'/images/ertiga-studio.jpg'},
 {title:'Kolhapur to All Over India',description:'Outstation journeys from Kolhapur, coordinated with care for your route and travel needs.',sortOrder:3,image:cityNight},
 {title:'One Way & Return Journeys',description:'Choose a one-way ride or plan a return journey with details confirmed directly by our team.',sortOrder:4,image:'/images/ertiga-kolhapur.jpg'},
 {title:'Holiday Tour Packages',description:'Discover local lakeside views and plan holidays around the places you want to see.',sortOrder:5,image:lake},
 {title:'Marriage & Event Services',description:'Arrange guest and event travel support for weddings and special occasions.',sortOrder:6,image:'/images/ertiga-celebration.jpg'}
];
const gallery=[
 {title:'Maruti Suzuki Ertiga AC',category:'Vehicles',image:'/images/ertiga-studio.jpg',alt:'Maruti Suzuki Ertiga for Shourya Travels',credit:'Shourya Travels',sourceUrl:''},
 {title:'Mahindra AC ride',category:'Vehicles',image:'/images/mahindra-kuv.jpg',alt:'Mahindra AC vehicle for Shourya Travels',credit:'Shourya Travels',sourceUrl:''},
 {title:'A Shourya celebration journey',category:'Journeys',image:'/images/ertiga-celebration.jpg',alt:'Decorated Ertiga for a celebration journey',credit:'Shourya Travels',sourceUrl:''},
 {title:'Mahalaxmi Temple entrance',category:'Temples',image:temple,alt:'Entrance of Mahalaxmi Temple, Kolhapur',credit:'Dharmadhyaksha · CC BY-SA 3.0',sourceUrl:'https://commons.wikimedia.org/wiki/File:Entrance_of_Mahalaxmi_temple,_Kolhapur.JPG'},
 {title:'Rankala Lake, Kolhapur',category:'Holiday',image:lake,alt:'Rankala Lake in Kolhapur',credit:'Pmangaonkar · CC BY-SA 4.0',sourceUrl:'https://commons.wikimedia.org/wiki/File:Rankala_Kolhapur.jpg'},
 {title:'Kolhapur city at night',category:'Kolhapur',image:cityNight,alt:'View of Kolhapur from Rankala at night',credit:'Ajinkya A Shinde · CC BY-SA 4.0',sourceUrl:'https://commons.wikimedia.org/wiki/File:Kolhapur_at_night_from_Rankala.jpg'},
 {title:'Kolhapur Darshan — Mahalaxmi Temple',category:'Kolhapur Darshan',image:temple,alt:'Mahalaxmi Temple in Kolhapur',credit:'Dharmadhyaksha · CC BY-SA 3.0',sourceUrl:'https://commons.wikimedia.org/wiki/File:Entrance_of_Mahalaxmi_temple,_Kolhapur.JPG'},
 {title:'Kolhapur Darshan — Rankala Lake',category:'Kolhapur Darshan',image:lake,alt:'Rankala Lake in Kolhapur',credit:'Pmangaonkar · CC BY-SA 4.0',sourceUrl:'https://commons.wikimedia.org/wiki/File:Rankala_Kolhapur.jpg'}
];
try {
 await mongoose.connect(uri);
 for(const item of vehicles){const{image,...initial}=item;await Vehicle.updateOne({name:item.name},{$set:{image},$setOnInsert:initial},{upsert:true});}
 for(const item of services){const{image,...initial}=item;await Service.updateOne({title:item.title},{$set:{image},$setOnInsert:initial},{upsert:true});}
 for(const{title,...fields}of gallery){await Gallery.updateOne({title},{$set:fields,$setOnInsert:{title}},{upsert:true});}
 console.log('Kolhapur-focused vehicle, service and gallery images are ready.');
} catch(error){console.error(error.message);process.exitCode=1;} finally{await mongoose.disconnect();}
