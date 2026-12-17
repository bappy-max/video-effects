import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import "./app.css";
import { withBase } from "../lib/base";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="antialiased">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" type="image/svg+xml" href={withBase("favicon.svg")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}

export function HydrateFallback() {
  return null;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main
      id="main"
      className="isolate mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12"
    >
      <h1 className="text-3xl font-semibold tracking-tight text-balance">
        {notFound
          ? "Page introuvable"
          : "La bibliothèque n’a pas pu se charger"}
      </h1>
      <p className="mt-4 text-base text-pretty text-muted">
        {notFound
          ? "Choisis un effet dans la bibliothèque."
          : "Recharge la page et réessaie."}
      </p>
      <p className="mt-6 text-base sm:text-sm">
        <Link className="underline underline-offset-4 hover:text-accent" to="/">
          Retour à la bibliothèque
        </Link>
      </p>
    </main>
  );
}
