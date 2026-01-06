//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

import React, { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/WELLNESS ON WHEELS.jpg"; // Put your logo in src folder

type FormData = {
  name: string;
  email: string;
  phone: string;
};
const App: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
  });

  // Floating leaves, bubbles, circles
  useEffect(() => {
    const createFloatingElement = (
      className: string,
      count: number,
      minSize: number,
      maxSize: number,
      animation: string,
      durationMin: number,
      durationMax: number
    ) => {
      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.className = className;
        const size = minSize + Math.random() * (maxSize - minSize);
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * window.innerWidth}px`;
        el.style.animationName = animation;
        el.style.animationDuration = `${durationMin +
          Math.random() * (durationMax - durationMin)}s`;
        document.body.appendChild(el);
      }
    };

    createFloatingElement("leaf", 20, 15, 25, "floatUp", 8, 15);
    createFloatingElement("bubble", 15, 8, 12, "floatBubble", 6, 12);
    createFloatingElement("circle", 10, 20, 50, "floatCircle", 10, 20);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Good Morning ${form.name}! 🌿`);
  };

  return (
    <div className="app-container">
      {/* Header with logo */}
      <div className="top-heading">
        <img src={logo} alt="Tann Mann Gaadi Logo" className="logo" />
        <span>The Tann Mann Gaadi</span>
      </div>

      {/* Card */}
      <div className="card">
        <div className="greeting-box">🌿 Good Morning</div>
        <p>Start your day with positivity</p>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <button type="submit">Submit</button>
        </form>
        <div className="footer">Made using React + TypeScript</div>
      </div>
    </div>
  );
};

export default App;
