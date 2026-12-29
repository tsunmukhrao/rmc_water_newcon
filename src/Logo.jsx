import React from "react";

export default function Logo({ footer = false }) {
  return (
    <img
      src="/logo.png"
      alt="Municipal Corporation Logo"
      className={footer ? "footer-logo" : "site-logo"}
    />
  );
}