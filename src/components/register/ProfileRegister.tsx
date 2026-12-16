import React from "react";
import { Link } from "react-router";

export default function ProfileRegister() {
  return (
    <section className="reg-section">
      <div className="reg-container">
        {/* Title/Content Layout  */}
        <div className="reg-content">
          <h1 className="reg-title">REGISTER</h1>

          <div id="reg-input">
            <div className="reg-name">name :________________</div>
            <div className="reg-email">email :________________</div>
            <div className="reg-pass">password :________________</div>
          </div>
          <div id="reg-return-button" className="counter">
            <Link to="/">Return</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
