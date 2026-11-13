# SHOURYA TRAVELS — Car Rental & Travel Booking Management System

A full-stack MCA major-project starter using React/Vite, Express, MongoDB/Mongoose, JWT admin access, booking requests, vehicle/service/gallery management and WhatsApp enquiry links.

## Included
- Public Home, About, Vehicles, Services, Gallery, Contact, Booking Confirmation and private phone-verified booking lookup.
- Validated MongoDB booking/contact forms. Booking submissions are **Pending requests**, not confirmed reservations.
- WhatsApp direct chat to +91 98224 44209 with prefilled messages; no Business API.
- Secure admin login (bcrypt hash + signed JWT); overview, booking management, vehicle CRUD/image upload/availability/pricing configuration, services CRUD, customer list, gallery upload/delete.
- Mongoose models: User, Admin, Vehicle, Booking, Service, Gallery, ContactInquiry.
- Responsive, animated interface, lightbox gallery, downloadable booking PDF and form/loading/error/empty states.
- Supplied Shourya logo bundled. A separate business poster was not present in the uploaded assets, so no poster-specific details were invented.

## Requirements and setup
Node.js 18+, npm, and MongoDB Community Server or Atlas.

1. Open the extracted project folder in VS Code and start MongoDB.
2. Backend terminal:
   ```bash
   cd backend
   cp .env.example .env
   # Set MONGODB_URI, JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD in .env.
   npm install
   npm run seed:admin
   npm run seed:content
   npm run dev
   ```
3. Frontend terminal:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
4. Open http://localhost:5173. Admin login is /admin/login.

For local MongoDB, use `mongodb://127.0.0.1:27017/shourya_travels`. Set a long random JWT secret and a private admin password of at least 12 characters. `npm run seed:admin` creates/updates the account using environment credentials and stores only a bcrypt hash. Change environment credentials and rerun the seed to rotate access. Run `npm run seed:content` to add the two provided vehicles, six service categories, and India-focused gallery defaults. It refreshes the supplied vehicle/gallery image paths; rerun after updating the project files. Never commit `.env` files.

## Environment
Backend `.env`: `PORT` (5000), `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` (8h), `CLIENT_ORIGIN` (5173), `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `MAX_UPLOAD_MB` (5). Frontend `.env`: `VITE_API_URL=http://localhost:5000/api`.

## Admin login troubleshooting

If sign-in reports incorrect credentials, check `backend/.env`: the email entered in the form must exactly match `ADMIN_EMAIL`, and the password must match `ADMIN_PASSWORD`. From the `backend` folder, run `npm run seed:admin` after changing either value; the seed hashes the configured password and upserts that email. Use a password of at least 12 characters. No default admin account is hardcoded.

## API overview
Public: `GET /api/health`, `GET /api/vehicles|services|gallery`, `POST /api/bookings`, `GET /api/bookings/:id?phone=...`, `POST /api/contact`.
Admin bearer token: `/api/auth/login`, `/api/auth/me`, `/api/admin/stats`, `/bookings`, `/customers`, `/vehicles`, `/services`, `/gallery`, `/inquiries`; resource routes support CRUD methods. Vehicle upload field: `image`; gallery upload field: `images`.

## Kolhapur image credits

The local Ertiga and Mahindra vehicle photographs were supplied with the project request. Kolhapur destination photographs are linked from Wikimedia Commons; credits and source links are shown in the gallery lightbox:
- Mahalaxmi Temple entrance — Dharmadhyaksha, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Entrance_of_Mahalaxmi_temple,_Kolhapur.JPG
- Rankala Lake — Pmangaonkar, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Rankala_Kolhapur.jpg
- Kolhapur city at night from Rankala — Ajinkya A Shinde, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Kolhapur_at_night_from_Rankala.jpg

## Production checklist
Use HTTPS, unique secrets, database backups/network restrictions, strict production CORS, logging/monitoring and a privacy/retention review. Local image uploads in `backend/uploads` are for development; use persistent/object storage for ephemeral hosting. Replace demo Unsplash images with licensed Shourya photographs. Prices are not invented: an admin can configure fixed rates or leave vehicles quote-based. Email notifications and a specific Google Maps pin require provider/business configuration and are not represented as already configured.

## Apply this image/admin repair in VS Code

1. Stop both running terminals with Ctrl+C. Back up your existing backend/.env and backend/uploads, then extract this project into a new folder. Copy the backed-up .env and uploads into the new backend folder. Do not overwrite them with .env.example.
2. Open the inner shourya-travels folder in VS Code (it contains backend and frontend).
3. Open backend/.env. Set MONGODB_URI, your intended ADMIN_EMAIL, and a new private ADMIN_PASSWORD of at least 12 characters. Save. The spelling gmail.com and gamil.com is not interchangeable. No shared password is embedded in this project.
4. In a terminal at the project root, run `cd backend`, install dependencies using the package manager, then run `npm run seed:admin`. The command reports missing settings individually, generates a JWT secret if the placeholder is still present, and verifies the stored password hash before reporting success.
5. Run `npm run images:vehicles` to replace only the two existing vehicle image fields in MongoDB. Prices and availability are preserved. Run `npm run seed:content` only if you also want to refresh the service/gallery seed images.
6. Run `npm run dev` in backend and leave it running.
7. Open a second terminal at the project root, run `cd frontend`, install dependencies if needed, then run `npm run dev`.
8. Open http://localhost:5173/admin/login. Enter exactly ADMIN_EMAIL and your new ADMIN_PASSWORD from backend/.env. The JWT secret is not your password.

Vehicle assets are frontend/public/images/ertiga-studio.jpg and frontend/public/images/mahindra-kuv.jpg. Database image fields use /images/ertiga-studio.jpg and /images/mahindra-kuv.jpg. These are served from the frontend, not from the backend uploads directory.
