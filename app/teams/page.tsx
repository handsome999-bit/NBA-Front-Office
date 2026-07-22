"use client";

import { useState } from "react";
import Link from "next/link";
import { teamSalaries } from "@/data/teams";

export default function TeamsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<
    "payroll-high" | "payroll-low" | "name"
  >("payroll-high");

  const filteredTeams = teamSalaries.filter((team) => {
    const keyword = searchTerm.trim().toLowerCase();

    return (
      team.team.toLowerCase().includes(keyword) ||
      team.abbreviation.toLowerCase().includes(keyword)
    );
  });

  const sortedTeams = [...filteredTeams].sort((a, b) => {
    if (sortOrder === "payroll-high") {
      return b.payroll - a.payroll;
    }

    if (sortOrder === "payroll-low") {
      return a.payroll - b.payroll;
    }

    return a.team.localeCompare(b.team);
  });

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm text-zinc-400 transition-colors hover:text-white"
        >
          ← Back to Dashboard
        </Link>

        <section className="mt-10">
          <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
            League Directory
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            Teams
          </h1>

          <p className="mt-3 text-zinc-400">
            Search teams and compare their financial positions.
          </p>
        </section>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by team name or abbreviation..."
            className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-white outline-none placeholder:text-zinc-500 focus:border-orange-500"
          />

          <select
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(
                event.target.value as
                  | "payroll-high"
                  | "payroll-low"
                  | "name"
              )
            }
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-zinc-300 outline-none focus:border-orange-500"
          >
            <option value="payroll-high">Highest Payroll</option>
            <option value="payroll-low">Lowest Payroll</option>
            <option value="name">Team Name A–Z</option>
          </select>
        </div>

        <section className="mt-6 grid gap-5 sm:grid-cols-2">
          {sortedTeams.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.abbreviation.toLowerCase()}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-orange-500"
            >
              <p className="text-sm font-medium text-orange-500">
                {team.abbreviation}
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                {team.team}
              </h2>

              <div className="mt-5 space-y-2 text-sm">
                <FinancialRow
                  label="Payroll"
                  value={formatCurrency(team.payroll)}
                />

                <FinancialRow
                  label="Cap Space"
                  value={formatCurrency(team.capSpace)}
                  valueClassName={
                    team.capSpace >= 0
                      ? "text-emerald-400"
                      : "text-red-400"
                  }
                />

                <FinancialRow
                  label="Luxury Tax"
                  value={formatCurrency(team.luxuryTax)}
                />
              </div>
            </Link>
          ))}
        </section>

        {sortedTeams.length === 0 && (
          <div className="mt-6 rounded-xl border border-zinc-800 px-6 py-12 text-center text-zinc-500">
            No teams found.
          </div>
        )}
      </div>
    </main>
  );
}

type FinancialRowProps = {
  label: string;
  value: string;
  valueClassName?: string;
};

function FinancialRow({
  label,
  value,
  valueClassName = "text-white",
}: FinancialRowProps) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-zinc-400">{label}</span>
      <span className={valueClassName}>{value}</span>
    </div>
  );
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);
}