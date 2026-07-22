"use client";
import Link from "next/link";
import { useState } from "react";
import { teamSalaries } from "@/data/teams";
import { dashboardStats } from "@/data/dashboard";
export default function Home() {
  const [sortOrder, setSortOrder] = useState<"high" | "low">("high");

  const sortedTeams = [...teamSalaries].sort((a, b) => {
    if (sortOrder === "high") {
      return b.payroll - a.payroll;
    }

    return a.payroll - b.payroll;
  });
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      

      <section className="mx-auto max-w-7xl px-6 py-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-orange-500">
          2026–27 Season
        </p>

        <h2 className="text-4xl font-bold tracking-tight">
          League Overview
        </h2>

        <p className="mt-3 max-w-2xl text-zinc-400">
          Analyze team salaries, draft assets, player performance,
          transactions, and injury risk.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
            />
          ))}
        </div>
        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Team Salary Overview</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Estimated payroll and salary-cap position
              </p>
            </div>

            <select
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as "high" | "low")
              }
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 outline-none hover:border-zinc-500"
            >
              <option value="high">Highest Payroll</option>
              <option value="low">Lowest Payroll</option>
            </select>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-left">
              <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-6 py-4">Team</th>
                  <th className="px-6 py-4">Payroll</th>
                  <th className="px-6 py-4">Cap Space</th>
                  <th className="px-6 py-4">Luxury Tax</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-800">
                {sortedTeams.map((team) => (
                  <tr
                    key={team.id}
                    className="bg-zinc-950 transition-colors hover:bg-zinc-900"
                  >
                    <td className="px-6 py-5">
                      <Link
                        href={`/teams/${team.abbreviation.toLowerCase()}`}
                        className="font-medium transition-colors hover:text-orange-400"
                      >
                        {team.team}
                      </Link>

                      <p className="text-sm text-zinc-500">
                        {team.abbreviation}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      {formatCurrency(team.payroll)}
                    </td>

                    <td
                      className={`px-6 py-5 ${team.capSpace >= 0 ? "text-emerald-400" : "text-red-400"
                        }`}
                    >
                      {formatCurrency(team.capSpace)}
                    </td>

                    <td className="px-6 py-5">
                      {formatCurrency(team.luxuryTax)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </section>
    </main>
  );
}

type StatCardProps = {
  title: string;
  value: string;
};

function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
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