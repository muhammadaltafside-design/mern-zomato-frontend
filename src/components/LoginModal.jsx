import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import "./LoginModal.css";

function LoginModal({ onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Login</h2>

        <input type="email" placeholder="Email" className="modal-input" />
        <input type="password" placeholder="Password" className="modal-input" />

        <div className="modal-actions">
          <button className="btn primary">Login</button>
          <button className="btn secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

        <hr />

        <button className="social-btn">f Continue with Facebook</button>

        <GoogleLogin
          onSuccess={(response) => {
            const user = jwtDecode(response.credential);
            console.log("Google user:", user);
            onClose();
          }}
          onError={() => console.log("Google login failed")}
        />
      </div>
    </div>
  );
}

export default LoginModal;
