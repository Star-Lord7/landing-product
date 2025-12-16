import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("catalogo", "routes/catalogos.tsx"),
    route("contacto", "routes/contactos.tsx"),
] satisfies RouteConfig;
