import type { Metadata } from "next";
import "./gallary.css";
import GallaryClient from "./GallaryClient";

export const metadata: Metadata = {
  title: "Gallary | Sri Gayathri Hospital",
  description: "Explore our hospital facilities including OP rooms, OT, lab, labour room and more.",
};

export default function GallaryPage() {
  return (
    <div className="gallary-container">
      <h1 className="gallary-title">Our Gallary</h1>
      <p className="gallary-subtitle">
        Take a look at our hospital facilities — Operation Theatres, OP rooms, 
        Labs, Labour Room, Wards, and more.
      </p>
      <GallaryClient />
    </div>
  );
}