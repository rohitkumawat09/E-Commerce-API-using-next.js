import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

 await connectDB();

 const body = await req.json();

 const upload = await cloudinary.uploader.upload(body.image, {
   folder: "products"
 });

 const product = await Product.create({
   name: body.name,
   price: body.price,
   description: body.description,
   image: upload.secure_url
 });

 return NextResponse.json(product);

}