import React from "react";

export default function Spinner() {
  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <div className="spinner" aria-label="Loading">Loading…</div>
    </div>
  );
}