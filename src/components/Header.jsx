import { useState } from "react";
import { useLocation } from "react-router-dom";
import LoginModal from "./LoginModal";

function Header() {
  const location = useLocation();
  const showAuthButtons = location.pathname === "/";
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="header">
        <div className="brand">Zomato!</div>
        {showAuthButtons && (
          <div className="auth-links">
            <button className="btn" onClick={() => setShowModal(true)}>
              Login
            </button>
            <button className="btn" onClick={() => setShowModal(true)}>
              Create an account
            </button>
          </div>
        )}
      </div>

      {showModal && <LoginModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Header;
