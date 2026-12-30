import React from "react";
import {
  Cpu,
  LayoutDashboard,
  Smartphone,
  Monitor,
  Activity,
  Settings,
  ShieldCheck
} from "lucide-react";

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>◈ ORBIT</h1>
        <p className="subtitle">DEVICE INTELLIGENCE</p>

        <nav>
          <div className="active"><LayoutDashboard /> Dashboard</div>
          <div><Smartphone /> My devices</div>
          <div><Activity /> Diagnostics</div>
          <div><Monitor /> PC configuration</div>
          <div><ShieldCheck /> Security</div>
          <div><Settings /> Settings</div>
        </nav>

        <p className="version">ORBIT PLATFORM · V1.0</p>
      </aside>

      <main>
        <header>
          <div>
            <p className="eyebrow">INTELLIGENT DEVICE MANAGEMENT</p>
            <h2>Welcome to ORBIT.</h2>
            <p className="muted">Your devices. One intelligent platform.</p>
          </div>
          <div className="status">● SYSTEM ONLINE</div>
        </header>

        <section className="hero">
          <div>
            <p className="eyebrow">ORBIT INTELLIGENCE</p>
            <h2>Understand your technology.</h2>
            <p>Manage, monitor and understand your devices from one place.</p>
            <button>Explore platform ↗</button>
          </div>
          <div className="orb"><Cpu size={65} /></div>
        </section>

        <h3>Platform overview</h3>

        <section className="cards">
          <article><Smartphone /><h3>My devices</h3><p>Manage your device profiles.</p></article>
          <article><Activity /><h3>Diagnostics</h3><p>Explore device health information.</p></article>
          <article><Monitor /><h3>PC configuration</h3><p>Explore hardware compatibility.</p></article>
        </section>

        <footer>ORBIT © 2026 — INTELLIGENT DEVICE MANAGEMENT</footer>
      </main>
    </div>
  );
}
