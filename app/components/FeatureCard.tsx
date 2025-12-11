// app/components/FeatureCard.tsx
"use client";
import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  image?: string;
}

export default function FeatureCard({ title, description, image }: FeatureCardProps) {
  return (
    <div className="card">
      {image && <img src={image} alt={title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />}
      <div style={{ padding: "16px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--primary)" }}>{title}</h3>
        <p style={{ color: "var(--muted)", fontSize: "15px", lineHeight: "1.5" }}>{description}</p>
      </div>
    </div>
  );
}