import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    const activePickups = await prisma.pickup.findMany({
        where: {
            status: {
                in: ["Pending", "Assigned", "Picked", "In Progress", "Delayed"] 
            },
        },
        include: {
            donation: true,
            requester: true,
            driver: true
        }
    })
    return NextResponse.json(activePickups)
}