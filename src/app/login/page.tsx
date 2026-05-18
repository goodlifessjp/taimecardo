"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
export default function LoginPage(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  return <form onSubmit={async e=>{e.preventDefault(); await signIn("credentials",{email,password,callbackUrl:"/timecard"});}}>
    <h1>ログイン</h1><input placeholder="メール" value={email} onChange={e=>setEmail(e.target.value)}/><input placeholder="パスワード" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><button>ログイン</button>
  </form>;
}
