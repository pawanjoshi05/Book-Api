# ■ Book API - Node.js + Express
This is a simple REST API to manage a list of books. It supports basic CRUD operations using
HTTP methods.
## ■ Technologies Used
- Node.js
- Express.js
- Postman (for testing)
## ■ Features
- **GET /books** → Fetch all books
- **POST /books** → Add a new book
- **PUT /books/:id** → Update a book by ID
- **DELETE /books/:id** → Delete a book by ID
## ■■ How to Run the Project
1. Clone the repo:
```
git clone
cd book-api
```
2. Install dependencies:
```
npm install
```
3. Start the server:
```
node server.js
```
4. Open Postman and test API at:
```
http://localhost:3000/books
```
## ■ Sample Postman Requests
### ■ GET all books
```
GET http://localhost:3000/books
```
### ■ POST new book
```
POST http://localhost:3000/books
```
**Body (JSON):**
```
{
"title": "Atomic Habits",
"author": "James Clear"
}
```
### ✏■ PUT update book
```
PUT http://localhost:3000/books/1
```
**Body (JSON):**
```
{
"title": "Updated Title",
"author": "Updated Author"
}
```
### ■ DELETE book
```
DELETE http://localhost:3000/books/1
```
## ■ Project Structure
```
book-api/
■■■ server.js
■■■ package.json
■■■ README.md
```
## ■ Concepts Covered
- REST API
- Express Routing
- HTTP Methods (GET, POST, PUT, DELETE)
- JSON Handling
- Middleware in Express
- Status Codes (200, 201, 404, etc.)
- API Testing with Postman
## ■■■ Author
Made as part of a web development internship task to demonstrate understanding of RESTful APIs
using Express.js.