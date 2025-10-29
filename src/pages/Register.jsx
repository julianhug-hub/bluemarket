import React from "react";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";

export default function Register() {
  return (
    <div className="py-10">
      <div className="max-w-md mx-auto card">
        <h1 className="text-2xl font-bold mb-4">Registrierung</h1>
        <div className="grid gap-4">
          <Input label="E-Mail" type="email" placeholder="du@example.com" />
          <Input label="Passwort" type="password" placeholder="••••••••" />
          <Input label="Passwort bestätigen" type="password" placeholder="••••••••" />
          <Button>Account erstellen</Button>
        </div>
      </div>
    </div>
  );
}
