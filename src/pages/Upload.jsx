import React from "react";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";

export default function Upload() {
  return (
    <div className="py-10">
      <div className="max-w-xl mx-auto card">
        <h1 className="text-2xl font-bold mb-4">Material / Auftrag hochladen</h1>
        <div className="grid gap-4">
          <Input label="Titel" type="text" placeholder="z. B. Mathe-Zusammenfassung" />
          <Input label="Beschreibung" type="text" placeholder="Kurz & knackig" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Preis (€)" type="number" placeholder="19.99" />
            <Input label="Kategorie" type="text" placeholder="z. B. Schule, Uni, Design" />
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-white/80">Datei</span>
            <input type="file" className="file:mr-4 file:px-4 file:py-2 file:rounded-xl file:border-0 file:bg-brand-500 file:text-white hover:file:bg-brand-600 input" />
          </label>
          <Button>Hochladen</Button>
        </div>
      </div>
    </div>
  );
}
