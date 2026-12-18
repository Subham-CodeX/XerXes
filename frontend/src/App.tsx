import {
  ShieldCheck,
  Wallet,
  Layers3,
  Globe,
  Server,
  Database,
  ArrowRight,
} from "lucide-react";

import { useQuery } from "@tanstack/react-query";
import api from "./services/api";

interface HealthResponse {
  success: boolean;
  services: {
    api: string;
    database: string;
    stellar: string;
  };
}

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Escrow",
    description:
      "Protect project funds using decentralized smart contracts.",
  },
  {
    icon: Layers3,
    title: "Milestone Payments",
    description:
      "Release payments when agreed project milestones are completed.",
  },
  {
    icon: Wallet,
    title: "Non-Custodial Wallets",
    description:
      "Maintain control of your blockchain identity and assets.",
  },
];

function App() {
  const health = useQuery<HealthResponse>({
    queryKey: ["system-health"],

    queryFn: async () => {
      const response = await api.get("/health");
      return response.data;
    },

    retry: false,
    refetchInterval: 30000,
  });

  const services = [
    {
      name: "Backend API",
      icon: Server,
      status: health.data?.services.api,
    },
    {
      name: "MongoDB",
      icon: Database,
      status: health.data?.services.database,
    },
    {
      name: "Stellar RPC",
      icon: Globe,
      status: health.data?.services.stellar,
    },
  ];

  return (
    <main className="min-h-screen bg-xerxes-background text-xerxes-text">
      <nav className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-xerxes-gold" />

            <span className="text-xl font-bold tracking-[0.25em] text-xerxes-gold">
              XERXES
            </span>
          </div>

          <span className="rounded-full border border-xerxes-gold/30 px-4 py-2 text-xs text-xerxes-gold">
            Stellar Testnet
          </span>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-xerxes-gold">
          The future of freelance payments
        </p>

        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          Trust Without
          <span className="block text-xerxes-gold">
            Boundaries.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-xerxes-muted">
          A blockchain-powered freelancer escrow and milestone
          payment platform built on Stellar and Soroban.
        </p>

        <a
          href="#system-status"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-xerxes-gold px-7 py-4 font-semibold text-xerxes-background"
        >
          Explore System
          <ArrowRight size={18} />
        </a>

        <div className="mt-20 grid gap-6 text-left md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-xerxes-surface p-7"
            >
              <Icon className="mb-5 h-9 w-9 text-xerxes-gold" />

              <h2 className="text-xl font-semibold">{title}</h2>

              <p className="mt-3 leading-relaxed text-xerxes-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="system-status"
        className="mx-auto max-w-7xl px-6 pb-20"
      >
        <h2 className="mb-6 text-2xl font-semibold">
          System Status
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {services.map(({ name, icon: Icon, status }) => (
            <div
              key={name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-xerxes-surface p-5"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-xerxes-muted" />
                <span>{name}</span>
              </div>

              <span
                className={
                  status === "online"
                    ? "text-xerxes-success"
                    : "text-xerxes-muted"
                }
              >
                {health.isPending
                  ? "Checking..."
                  : health.isError
                    ? "Unavailable"
                    : status === "online"
                      ? "Online"
                      : "Offline"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 p-6 text-center text-sm text-xerxes-muted">
        XERXES — Built on Stellar. Powered by Soroban.
      </footer>
    </main>
  );
}

export default App;