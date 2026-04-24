import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/quality-integrity")({
  beforeLoad: () => {
    throw redirect({ to: "/quality-and-integrity" });
  },
  component: () => null,
});
