NOTES MANAGEMENT APPLCATION
----------------------------------

INTRO 
----------------------------------
Notes Management Application is a backend application developed using Node.js , Express.js and MongoDB

TECHNOLOGIES USED
----------------------------------
Node.js
Express.js
MongoDB
Mongoose
JWT
Bcrypt.js
Postman
dotenv
CORS

PROJECT WORKING FLOW
-----------------------------------
* First the Admin registers into the application.
* During registration the password is hashed using bcrypt before storing the Admin details in MongoDB.
* After registration the Admin logs in using their email and password.
* The system checks the entered password with the stored hashed password. If the credentials are correct a JWT token is generated.
* This token is used to access protected Notes APIs.
* The authentication middleware verifies the JWT token before allowing access to these APIs.
* After successful authentication, the Admin can perform the following operations:

1. Create a Note.
2. Get All Notes.
3. Update an Existing Note.
4. Delete a Note.

NOTE : All note details are stored and managed in MongoDB.
----------------------------------------------------------

CRUD Operations
----------------------------------------
POST| Add a new note
GET| Fetch all notes
PUT| Update an existing note
DELETE| Delete a note

NOTES DATABASE FIELDS
------------------------------------------
note_title
note_content
note_date

API Endpoints
-------------------------------------------
* Admin APIs
POST--- /auth/register| Register Admin
POST---/auth/login| Login Admin

* Notes APIs
POST--- /notes/create| Create Note
GET--- /notes/all| Get All Notes
PUT--- /notes/update/:id| Update Note
DELETE--- /notes/delete/:id| Delete Note

All Notes APIs require JWT authentication.

PROJECT STRUCTURE 
-------------------------------------------
config – Database connection.
models – Admin and Note schemas.
routes – Authentication and Notes APIs.
middleware – JWT authentication.
server.js – Main application file.

ENVIRONMENT VARIABLES 
----------------------------------------------
PORT
MONGO_URI
JWT_SECRET

TESTING 
------------------------------------------------
Postman is used to test the APIs by sending HTTP requests and checking their responses.