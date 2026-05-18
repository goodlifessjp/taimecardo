"use client";
import { useState } from "react";
export default function NewEmployee(){
  const [name,setName]=useState(""); const [employeeNumber,setEmployeeNumber]=useState(""); const [email,setEmail]=useState("");
  return <form onSubmit={async e=>{e.preventDefault(); await fetch('/api/employees',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,employeeNumber,email,employmentType:'FULL_TIME',hireDate:new Date().toISOString(),withholdingType:'甲'})}); alert('保存しました');}}>
    <h1>社員登録</h1><input placeholder="氏名" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="社員番号" value={employeeNumber} onChange={e=>setEmployeeNumber(e.target.value)}/><input placeholder="メール" value={email} onChange={e=>setEmail(e.target.value)}/><button>保存</button>
  </form>;
}
