import { useState } from "react";

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCode() {
  let code = "";
  for (let i = 0; i < 6; i++) code += CHARS[Math.floor(Math.random() * CHARS.length)];
  return code;
}

// Parent ko "code" aur "refresh" milta hai: const captcha = useCaptcha();
export function useCaptcha() {
  const [code, setCode] = useState(makeCode);
  return { code, refresh: () => setCode(makeCode()) };
}

export default function Captcha({ captcha, value, onChange }) {
  return (
    <>
      <label>CAPTCHA</label>
      <div className="captcha-row">
        <div className="captcha">{captcha.code}</div>
        <button type="button" className="btn-outline" onClick={captcha.refresh}>↻</button>
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter CAPTCHA"
      />
    </>
  );
}
