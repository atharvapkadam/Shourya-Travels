// Run once from backend/: moves old /uploads images into MongoDB.
import '../config/env.js';
import fs from 'fs';
import mongoose from 'mongoose';
import sharp from 'sharp';
import Media from '../models/Media.js';
await mongoose.connect(process.env.MONGODB_URI);
for (const name of ['vehicles','galleries','services']) {
  const col = mongoose.connection.collection(name);
  for (const row of await col.find({ image: /^\/uploads\// }).toArray()) {
    const file = '.' + row.image;
    if (!fs.existsSync(file)) { console.log('Missing, re-upload in admin:', row.name || row.title); continue; }
    const data = await sharp(file).rotate().resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 76 }).toBuffer();
    await col.updateOne({ _id: row._id }, { $set: { image: `/media/${(await Media.create({ data })).id}` } });
    console.log('Moved:', row.name || row.title);
  }
}
await mongoose.disconnect();
