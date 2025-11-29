import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/products.routes.js"
import cartRoutes from "./routes/cart.routes.js";
import userRoutes from "./routes/user.routes.js"

const app=new express();

//Middleware to parse JSON request body
app.use(express.json());

// -----------------------
//  CONNECT TO DATABASE
//
mongoose.connect("mongodb://localhost:27017/shoppyglobe")
    .then(() => console.log("DB CONNECTED SUCCESSFULLY"))
    .catch(err => console.log("DB CONNECTION ERROR:", err.message));

// -----------------------
//  ROUTES
// -----------------------
//
app.use("/api",productRoutes);
app.use("/api",cartRoutes);
app.use("/api",userRoutes);

// -----------------------
//  SERVER START
// -----------------------
const PORT=5000;

app.listen(PORT,()=>{
    console.log(`SERVER IS LISTENING ON PORT ${PORT}`);  
});
