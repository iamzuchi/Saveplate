import { sendVerificationEmail } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";
import { hash } from "bcrypt";
import { randomBytes } from "crypto";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      name,
      email,
      password,
      role,
      phoneNumber,
      age,
      restaurantName,
      restaurantAddress,
      location,
      vehicleName,
      licensePlate,
      driverImage,
      vehicleType
    } = data;

    // Check required fields
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: "Name, email, password, and role are required." },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists." },
        { status: 400 }
      );
    }

    // Validate role against Prisma Role enum
    const validRoles = Object.values(Role);
    if (!validRoles.includes(role.toUpperCase() as Role)) {
      return NextResponse.json(
        { error: `Invalid role. Must be one of: ${validRoles.join(", ")}` },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    // Create new user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role.toUpperCase() as Role,
        phoneNumber,
        age: Number(age),
        restaurantName,
        restaurantAddress,
        location,
        vehicleName,
        licensePlate,
        driverImage,
        vehicleType
      }
    });
    
    // Create verification token
    const token = randomBytes(32).toString("hex")
    await prisma.verificationToken.create({
        data: {
           identifier: email,
           token,
           expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
         },
   })

       await sendVerificationEmail(email, token)

    return NextResponse.json(
      { message: "Registration successful.", user },
      { status: 201 }
    );

  } catch (error) {
    console.error("Registration error", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
} 
