
import { getServerSession } from "next-auth";
import Navbar from "./Navbar";
import { authOption } from "./api/auth/[...nextauth]/route";

export default async function Home() {
  const  session = await getServerSession(authOption)
  return (
    <>

     <Navbar/>
   
   <div>hello {session && <span>{session.user!.name}</span>}</div>
    </>
    
  )}