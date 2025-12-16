import type { Route } from "./+types/home";
import { Catalogo } from "~/pages/Catalogo";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Catálogo" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Catalogos() {
  return <Catalogo />;
}