import jwt from "jsonwebtoken";
import dotenv from "dotenv";

/*
Script to generate a static long-lived token using our secret defined in .env */

const secret = process.env.JWT_SECRET;

const token = jwt.sign({ access: "itunes" }, secret);

console.log("Your static token:");
console.log(token);
