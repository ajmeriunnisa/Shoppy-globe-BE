# ShoppyGlobe Backend API

This is the backend of the **ShoppyGlobe E-commerce application** built using **Node.js**, **Express.js**, and **MongoDB**.  
It provides RESTful APIs for managing products, cart items, and user authentication.

---

## **Project Overview**
ShoppyGlobe is an e-commerce platform backend that supports:
- Product management (CRUD)
- Shopping cart operations (Add, Update, Delete, Fetch)
- User registration and login with JWT authentication

---

## **Features**
- Fetch all products or a single product
- Add products to the shopping cart
- Update or remove cart items
- User registration & login with secure password hashing
- JWT-based authentication to protect cart routes
- Input validation for all critical fields

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

---

## Folder Structure

ShoppyGlobe-BE/
│── controllers/
│── middleware/
│── models/
│── routes/
│── Screenshots/
│── app.js
│── package-lock.json
│── package.json

---

## How to Run the Project

1. Install dependencies:
   npm install

2. Start MongoDB on your system.

3. Start the server:
   npm start

4. Server will run at:
   http://localhost:5000

---

## API Routes

### User Routes

POST /api/register  
→ Register a new user

POST /api/login  
→ Login user and return JWT token

---

### Product Routes

GET /api/products  
→ Fetch all products

GET /api/products/:id  
→ Fetch a single product using ID

POST /api/products  
→ Create a new product (Protected)

PUT /api/products/:id  
→ Update a product (Protected)

DELETE /api/products/:id  
→ Delete a product (Protected)

---

### Cart Routes

GET /api/cart  
→ Get user cart (Protected)

POST /api/cart  
→ Add item to cart (Protected)

PUT /api/cart/:id  
→ Update quantity of cart item (Protected)

DELETE /api/cart/:id  
→ Remove item from cart (Protected)

---

## Example Product JSON

{
  "name": "iPhone 14",
  "price": 90000,
  "description": "Latest Apple phone",
  "category": "Electronics",
  "stock": 20,
  "image": "https://example.com/iphone.png"
}

---

## Screenshots

All API testing screenshots are available inside:
ShoppyGlobe-BE//Screenshots/

## Github Repository Link

(uploaded the project on github and below is the github repository link)
https://github.com/ajmeriunnisa/Shoppy-globe-BE