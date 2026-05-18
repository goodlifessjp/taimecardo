"use client";
const post = async (action: string) => fetch("/api/timecard/clock", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ action }) });
export default function TimeCard(){
  return <main><h1>タイムカード</h1><div style={{display:"grid",gap:8,maxWidth:320}}>
    <button onClick={()=>post("clockIn")}>出勤打刻</button>
    <button onClick={()=>post("clockOut")}>退勤打刻</button>
    <button onClick={()=>post("breakStart")}>休憩開始</button>
    <button onClick={()=>post("breakEnd")}>休憩終了</button>
  </div></main>;
}
