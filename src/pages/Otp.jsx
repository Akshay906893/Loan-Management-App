import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  function handleVerify() {
    const ok = verifyOtp(otp);
    if (ok) navigate("/dashboard");
  }

  return (
    <div>
      <h2>OTP Verification</h2>
      <input placeholder="Enter OTP" onChange={e => setOtp(e.target.value)} />
      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}
