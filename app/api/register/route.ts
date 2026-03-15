import { prisma } from "@/prisma/lib/Prisma";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from'bcrypt'
import z, { email } from "zod";

export const schema =z.object({

    email:z.string().email(),
    password:z.string().min(5)
})


export async function POST(request:NextRequest){
    const body = await request.json();
    const validation = schema.safeParse(body)

    if (!validation.success) 
        return NextResponse.json(validation.error)

    const user=  await prisma.user.findUnique({
        where:{email:body.email }
    })

    if (user) return NextResponse.json({error:'already exists '})

    const hashedpassword= bcrypt.hash(body.password,10)

    const newUser= await prisma.user.create({
        data:{
            email: body.email,
            hashedpassword
        }
    })

    return NextResponse.json(newUser )
}