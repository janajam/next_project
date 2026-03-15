// import NextAuth from "next-auth";
// import GoogleProvider from "next-auth/providers/google"

// const handler=NextAuth({
// providers:[
//     GoogleProvider({
//         clientId: process.env.GOOGLE_CLIENT_ID !,
//         clientSecret:process.env.GOOGLE_CLIENT_SECRET !
//     })
// ]
// })

// export{handler as GET , handler as POST}

import { prisma } from "@/prisma/lib/Prisma";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from 'bcrypt'

export const authOption :NextAuthOptions ={
  adapter:PrismaAdapter(prisma),
  providers: [
 CredentialsProvider ({
  name:'credential',
  credentials:{
    email:{label:'Email' ,type:'email' , placeholder:'Email'},
    password:{label:'Password' , type:'password', placeholder:'Password'}
  },
  async authorize(credentials,req){
    if(!credentials?.email||!credentials?.password)
      return null;
    const user= await prisma.user.findUnique({
      where:
      {email:credentials.email}
    })
    if (!user) return null;
    const passwordMatch= await bcrypt.compare(credentials.password,user.hashedPassword!)
  }

 })
 ,
  GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
session:{
  strategy:'jwt'
}
}
const handler = NextAuth(authOption);

export { handler as GET, handler as POST };