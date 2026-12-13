"use client";

export default function TestPage() {
  return (
    <div style={{ padding: 40 }}>
      <button
        onPointerDown={() => alert("works")}
        style={{
          padding: 20,
          background: "red",
          color: "white",
          fontSize: 24,
        }}
      >
        CLICK ME
      </button>
    </div>
  );
}
