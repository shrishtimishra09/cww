import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import '../pages/vanilla/Login.css'; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        localStorage.setItem("userProfile", JSON.stringify(userData));
      }

      alert("Login successful!");
      navigate("/select");
    } catch (error) {
      alert("Login failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="back-button-container">
        <button onClick={() => navigate("/landing")} className="back-button">
          ← Back
        </button>
      </div>

      <div className="login-card-wrapper">
        <div className="login-card">
          <h2 className="login-title">Welcome Back 👋</h2>

          <div className="form-group">
            <label className="form-label">📧 Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">🔒 Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button onClick={handleLogin} disabled={loading} className="login-button">
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="signup-redirect">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/signup")} className="signup-link">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
