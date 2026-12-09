# Project Notes API

A secure REST API for creating and managing personal notes — with authentication, validation, advanced filtering, pinning, favouriting, archiving, duplicating, word count & reading time.

Built as a team project.

**Live API:** `https://your-render-link.onrender.com`
**Repo:** https://github.com/veronicachiemeka25-dev/Project-Notes-API.git

---

## 👥 Team Roles & Contributions

### Role 1 – Project Setup, Middleware and Validation by Veronica Chiemeka
* Set up the project folder structure.
* Initialise Express and configure the server.
* Configure environment variables using dotenv.
* Set up the MongoDB connection configuration.
* Implement request logging middleware.
* Implement centralized error-handling middleware.
* Create Joi validation for creating and updating notes.

### Role 2 – Database and Core CRUD Operations by Chukwuma Wonderful Esele 
* Create the Note Mongoose model/schema.
* Include title, content, category and tags.
* Add timestamps and the required title search index.
* Implement creating a note: `POST /api/notes`.
* Implement getting a single note: `GET /api/notes/:id`.
* Implement updating a note: `PUT /api/notes/:id`.
* Implement deleting a note: `DELETE /api/notes/:id`.
* Handle appropriate success and error responses.

### Role 3 – Advanced Queries and Filtering by Chidiebube Elsie N 
* Implement getting all notes: `GET /api/notes`.
* Implement pagination using page and limit.
* Implement sorting (newest, oldest, A–Z and Z–A).
* Implement searching by title and content.
* Implement filtering by category and tags.
* Return total notes and total pages.
* Implement viewing recent notes.
* Implement getting all categories and tags.

### Role 4 – Additional Features and Documentation by Mayowa Sunmonu
* Implement pinning notes.
* Implement favouriting notes.
* Implement archiving notes.
* Implement duplicating notes.
* Calculate word count and reading time.
* Test additional features using Postman.
* Prepare the README documentation.
* Include setup instructions, endpoint examples and screenshots.


## 🛠️ Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken) + bcryptjs
- Joi - Validation
- dotenv - Environment Variables
- Morgan - Request Logging
- Postman - Testing

---

## ✨ Features

- Project Setup with Express, dotenv, Logging & Central Error Handling
- Joi Validation for Notes
- Notes CRUD with MongoDB + Mongoose
- Advanced Queries: Pagination, Sorting, Search, Filter
- Recent Notes, Categories & Tags
- Pin / Unpin, Favourite, Archive, Duplicate
- Auto Word Count & Reading Time

---

## 📁 Project Structure

Project-Notes-API/
├── controllers/
│   ├── note.controller.js          # Role 2 + Role 3
│   ├── noteExtrasController.js     # Role 4 - pin, favourite, archive, duplicate
│   └── auth.controller.js
├── models/
│   ├── note.model.js               # Role 2
│   └── user.model.js
├── routes/
│   ├── note.route.js               # All note routes - old + Role 4
│   └── auth.route.js
├── middlewares/
│   ├── auth.middleware.js          # Role 1 - requireAuth
│   ├── validator.js                # Role 1 - Joi validateNote
│   ├── logger.js                   # Role 1
│   └── errorHandler.js             # Role 1
├── database/
│   └── db.js                       # Role 1 - MongoDB Connection
├── utils/
│   └── noteStats.js                # Role 4 - wordCount & readingTime
├── screenshots/
├── .env.example
├── server.js                       # Role 1 - Express Setup
├── package.json
└── README.md


## ⚙️ Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/veronicachiemeka25-dev/Project-Notes-API.git
cd Project-Notes-API
npm install


### 2. Create .ENV file

PORT=3007
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/notes-api
JWT_SECRET=your_super_secret_key_here

### 3. Run the Server

npm run dev
# or
npm start

Server will run on:

http://localhost:3007
Server is listening on Port 3007
MongoDB Connected Successfully

Test Check:
GET http://localhost:3007/api/notes

Authentication:
All /api/notes routes require a JWT token.

SignUp:
POST /api/auth/signup
Content-Type: application/json

{
  "name": "Nifemy",
  "email": "nifemy@example.com",
  "password": "password123"
}

Login:
POST /api/auth/login
Content-Type: application/json

{
  "email": "nifemy@example.com",
  "password": "password123"
}

Response(200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "675a...",
    "name": "Nifemy",
    "email": "nifemy@example.com"
  }
}

ENDPOINTS:

Notes Endpoints - Full List
Method          Endpoint               Description                                              Role
POST            /api/notes                  Create a note                                            Role 2
GET             /api/notes                  Get all notes + pagination, sorting, search, filter      Role 3
GET             /api/notes/recent           Get recent notes                                         Role 3
GET             /api/notes/categories       Get all categories                                       Role 3
GET             /api/notes/tags             Get all tags                                             Role 3
GET             /api/notes/:id              Get one note by ID                                       Role 2
PUT             /api/notes/:id              Update a note                                            Role 2 
DELETE          /api/notes/:id              Delete a note                                            Role 2
PATCH           /api/notes/:id/pin          Pin a note                                               Role 4
PATCH           /api/notes/:id/unpin        Unpin a note                                             Role 4
PATCH           /api/notes/:id/favourite    Add to favourites                                        Role 4
PATCH           /api/notes/:id/unfavourite  Remove from favourites                                   Role 4
PATCH           /api/notes/:id/archive      Archive a note                                           Role 4
PATCH           /api/notes/:id/unarchive    Restore archived note                                    Role 4
POST            /api/notes/:id/duplicate    Duplicate a note                                         Role 4

Pagination:
GET /api/notes?page=1&limit=10
Authorization: Bearer <token>

Reponses:
{
  "totalNotes": 25,
  "totalPages": 3,
  "currentPage": 1,
  "notes": [...]
}

Sorting:
GET /api/notes?sort=newest
GET /api/notes?sort=oldest
GET /api/notes?sort=az
GET /api/notes?sort=za

Values & Meaning
Value     Meaning
newest    Newest first
oldest    Oldest first
az        Title A-Z
za        Title Z-A

Searching:
GET /api/notes?search=study

Filtering:
GET /api/notes?category=personal
GET /api/notes?tags=study,backend
GET /api/notes?category=work&tags=urgent

Combined Example:
GET /api/notes?page=1&limit=5&sort=newest&search=study&category=personal
Authorization: Bearer <token>

Recent Notes:
GET /api/notes/recent
Authorization: Bearer <token>

Categories & Tags
GET /api/notes/categories
GET /api/notes/tags

Additional Features Example:
POST /api/notes
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Study Plan",
  "content": "Today I will study backend development and learn about pinning, favouriting and archiving notes.",
  "category": "personal",
  "tags": ["study", "backend"]
}
Response(201):
{
  "message": "Note created successfully",
  "note": {
    "_id": "675a1b2c3d4e5f6a7b8c9d01",
    "title": "My Study Plan",
    "content": "Today I will study backend...",
    "category": "personal",
    "tags": ["study", "backend"],
    "isPinned": false,
    "isFavourite": false,
    "isArchived": false,
    "wordCount": 15,
    "readingTime": 1
  }
}

Pin/Unpin
PATCH /api/notes/id/pin
Authorization: Bearer <token>

Response(200):
{
  "message": "Note pinned",
  "note": { "_id": "675a...", "title": "My Study Plan", "isPinned": true }
}

Patch:
PATCH /api/notes/675a1b2c3d4e5f6a7b8c9d01/unpin

Favourite/Unfavourite
PATCH /api/notes/id/favourite
Authorization: Bearer <token>

Response(200):
{
  "message": "Note added to favourites",
  "note": { "_id": "675a...", "isFavourite": true }
}

Patch:
PATCH /api/notes/id/unfavourite

Archived/UnAchieved
PATCH /api/notes/675a1b2c3d4e5f6a7b8c9d01/archive
Authorization: Bearer <token>

Response(200):
{
  "message": "Note archived",
  "note": { "_id": "675a...", "isArchived": true, "archivedAt": "2026-12-08T10:15:00.000Z", "isPinned": false }
}

NOTE: Archiving a note automatically unpins it.

PATCH /api/notes/675a1b2c3d4e5f6a7b8c9d01/unarchive

Duplicate:
POST /api/notes/675a1b2c3d4e5f6a7b8c9d01/duplicate
Authorization: Bearer <token>

Response(200):
{
  "message": "Note duplicated",
  "note": {
    "_id": "675a1b2c3d4e5f6a7b8c9d02",
    "title": "My Study Plan (Copy)",
    "isPinned": false,
    "isFavourite": false,
    "isArchived": false,
    "wordCount": 15,
    "readingTime": 1
  }
}

WordCount/Reading Time:
Note: Calculated automatically on create & update.
wordCount = number of words in (title + content)
readingTime = ceil(wordCount / 200) minutes
Example: 450 words = 3 mins reading time.

Filter:
GET /api/notes?pinned=true
GET /api/notes?favourite=true
GET /api/notes?archived=true

Testing with Postman:
1. Import the collection Project-Notes-API.postman_collection.json
2. Set variable baseUrl = http://localhost:3007 or your Render URL
3. Run Signup → Login → Copy token
4.  Set token variable → Run all Notes requests


Method         Endpoint                                       Expected
POST       /api/notes                             201, wordCount > 0, readingTime >= 1
GET        /api/notes?page=1&limit=5              200, returns totalNotes, totalPages
GET        /api/notes?search=study                200, only matching notes
GET        /api/notes/recent                      200, recent notes
PATCH      /api/notes/:id/pin                     200, isPinned: true
PATCH      /api/notes/:id/favourite               200, isFavourite: true
PATCH      /api/notes/:id/archive                 200, isArchived: true
PATCH      /api/notes/:id/unarchive               200, isArchived: false
POST       /api/notes/:id/duplicate               201, title ends with (Copy)
GET        /api/notes?pinned=true                 Only pinned notes
GET        /api/notes?favourite=true              Only favourites
GET        /api/notes?archived=true               Only archived


screenshots/
├── 01-signup.png
├── 02-login.png
├── 03-create-note.png
├── 04-get-all-notes-pagination.png
├── 05-search-filter.png
├── 06-recent-notes.png
├── 07-pin-note.png
├── 08-favourite-note.png
├── 09-archive-note.png
├── 10-duplicate-note.png
├── 11-get-pinned.png
└── 12-get-unarchived.png

 Deployment:
 Deployed on Render:
 Connect GitHub repo to Render
 Build Command: npm installStart 
 Command: npm start
 Add Environment Variables: MONGO_URI, JWT_SECRET, PORT