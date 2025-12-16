import type { Route } from "./+types/home";
import { Contacto } from "~/pages/Contacto";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contacto" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Contactos() {
  return <Contacto />;
}