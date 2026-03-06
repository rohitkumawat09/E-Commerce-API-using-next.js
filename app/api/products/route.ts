import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

// GET all products
export async function GET() {

  await connectDB();

  const products = await Product.find();

  return NextResponse.json(products);

}


// POST multiple products
export async function POST(req: Request) {

  await connectDB();

  const body = await req.json();

  // अगर single product हो तो array बना देंगे
  const products = Array.isArray(body) ? body : [body];

  const result = await Product.insertMany(products);

  return NextResponse.json(result);

}