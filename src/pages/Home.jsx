import React from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import Badge from "../components/ui/Badge.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="py-10">
      {/* Hero */}
      <section className="mb-10 grid gap-6 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Finde & verkaufe <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent">Material</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-brand-400">Aufträge</span>
          </h1>
          <p className="mt-3 text-white/70">
            BlueMarket verbindet Käufer und Anbieter – schnell, sicher, stylisch.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/upload"><Button>Jetzt hochladen</Button></Link>
            <a href="#browse"><Button variant="secondary">Angebote durchsuchen</Button></a>
          </div>
          <div className="mt-4 flex gap-2">
            <Badge>🔥 Trends</Badge>
            <Badge>⚡ 24h Lieferungen</Badge>
            <Badge>✅ Käuferschutz</Badge>
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-3">Schnellsuche</h3>
          <div className="grid gap-3">
            <Input placeholder="Suche nach Titel, Kategorie, Preis…" />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Min €" type="number" />
              <Input placeholder="Max €" type="number" />
            </div>
            <Button>Suchen</Button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section id="browse" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1,2,3,4,5,6].map((i) => (
          <Card
            key={i}
            title={`Beispielangebot #${i}`}
            subtitle="Kategorie • 24h Lieferung"
            footer={
              <div className="flex items-center justify-between">
                <span className="text-white/90 font-semibold">€ {(25*i).toFixed(2)}</span>
                <Button className="px-3">Jetzt bezahlen</Button>
              </div>
            }
          >
            <p className="text-white/70 mb-3">
              Kurze Beschreibung des Materials oder Auftrags. Modernes UI, glasklarer Look.
            </p>
            <div className="flex gap-2">
              <span className="chip">PDF</span>
              <span className="chip">Uni</span>
              <span className="chip">Express</span>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
