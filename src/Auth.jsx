import React, { useState } from "react";
import { supabase } from "./lib/supabase.js";

const wrap = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 22, fontFamily: "'Bai Jamjuree', system-ui, sans-serif", color: "#2b2118" };
const card = { width: "100%", maxWidth: 380, background: "linear-gradient(180deg,#fff,#FCFAF4)", border: "1px solid rgba(120,80,40,.14)", borderRadius: 20, padding: "26px 22px", boxShadow: "0 24px 50px -28px rgba(60,40,20,.5)" };
const inp = { width: "100%", boxSizing: "border-box", minHeight: 48, border: "1px solid #E3D8C5", borderRadius: 12, padding: "12px 14px", fontSize: 15, marginBottom: 11, background: "#FDFBF6", fontFamily: "inherit" };
const btn = { width: "100%", minHeight: 50, border: 0, borderRadius: 13, background: "linear-gradient(180deg,#C4542E,#BB4D2A)", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" };
const link = { background: "none", border: 0, color: "#BB4D2A", fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "inherit" };

export default function Auth({ onSkip }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit() {
    if (!email || !pw) { setMsg("กรอกอีเมลและรหัสผ่านก่อนนะ"); return; }
    setBusy(true); setMsg("");
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password: pw });
        if (error) throw error;
        setMsg("สมัครสำเร็จ! ถ้าระบบขอให้ยืนยันอีเมล โปรดเช็กกล่องจดหมายก่อน แล้วค่อยเข้าสู่ระบบ");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
        if (error) throw error;
      }
    } catch (e) {
      setMsg(e && e.message ? e.message : "เกิดข้อผิดพลาด ลองใหม่อีกครั้ง");
    }
    setBusy(false);
  }

  return (
    <div style={wrap}>
      <div style={card}>
        <div style={{ fontFamily: "'Trirong', Georgia, serif", fontSize: 24, fontWeight: 600, marginBottom: 2 }}>ชั้นหนังสือของฉัน</div>
        <div style={{ fontSize: 13, color: "#8a7d6c", marginBottom: 20 }}>
          {mode === "signin" ? "เข้าสู่ระบบเพื่อซิงก์ข้อมูลข้ามอุปกรณ์" : "สมัครบัญชีใหม่ (ฟรี) เพื่อเก็บข้อมูลบนคลาวด์"}
        </div>
        <input style={inp} type="email" inputMode="email" autoComplete="email" placeholder="อีเมล"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={inp} type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} placeholder="รหัสผ่าน"
          value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submit(); }} />
        {msg && <div style={{ fontSize: 12.5, color: "#9b2f1c", margin: "0 0 12px", lineHeight: 1.5 }}>{msg}</div>}
        <button style={{ ...btn, opacity: busy ? 0.7 : 1, marginBottom: 14 }} disabled={busy} onClick={submit}>
          {busy ? "กำลังดำเนินการ…" : mode === "signin" ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}
        </button>
        <div style={{ textAlign: "center", fontSize: 13.5, color: "#8a7d6c", marginBottom: 18 }}>
          {mode === "signin" ? "ยังไม่มีบัญชี? " : "มีบัญชีแล้ว? "}
          <button style={link} onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMsg(""); }}>
            {mode === "signin" ? "สมัครเลย" : "เข้าสู่ระบบ"}
          </button>
        </div>
        <div style={{ borderTop: "1px solid #EFE7D7", paddingTop: 14, textAlign: "center" }}>
          <button style={{ ...link, color: "#8a7d6c" }} onClick={onSkip}>ใช้แบบเครื่องเดียวก่อน (ไม่ซิงก์)</button>
        </div>
      </div>
    </div>
  );
}
