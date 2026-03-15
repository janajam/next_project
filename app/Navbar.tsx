'use client'
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const {status ,data:session}=useSession()
  return (
    <div>

      {status=== 'authenticated' && 
      <div>
        {session.user!.name}
        <Link href={'api/auth/signoit'} >sign out</Link>
        </div>}
      {status=== 'unauthenticated' && 
    <Link href={'api/auth/signin'}>sign in</Link>
   }
    </div>
    
  )}