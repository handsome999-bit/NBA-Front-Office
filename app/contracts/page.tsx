"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { players } from "@/data/players";

type SortOption = "salary-high" | "salary-low" | "contract-end";

export default function ContractsPage() {
  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("ALL");
  const [sortOption, setSortOption] =
    useState<SortOption>("salary-high");

  const teams = [...new Set(
    players.map((player) => player.teamAbbreviation)
  )].sort();

  const filteredPlayers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return players
      .filter((player) => {
        const matchesSearch =
          player.name.toLowerCase().includes(query) ||
          player.teamAbbreviation.toLowerCase().includes(query);

        const matchesTeam =
          teamFilter === "ALL" ||
          player.teamAbbreviation === teamFilter;

        return matchesSearch && matchesTeam;
      })
      .sort((a, b) => {
        if (sortOption === "salary-high") {
          return b.salary - a.salary;
        }

        if (sortOption === "salary-low") {
          return a.salary - b.salary;
        }

        return a.contractEndYear - b.contractEndYear;
      });
  }, [search, teamFilter, sortOption]);

  const upcomingFreeAgents = players.filter(
    (player) => player.contractEndYear <= 2027
  );

  const totalSalary = filteredPlayers.reduce(
    (total, player) => total + player.salary,
    0
  );

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <nav className="flex flex-wrap items-center gap-5 border-b border-zinc-800 pb-5">
          <Link href="/" className="font-semibold text-white">
            NBA Front Office
          </Link>

          <Link
            href="/trade-machine"
            className="text-sm text-zinc-400 hover:text-orange-400"
          >
            Trade Machine
          </Link>

          <Link
            href="/contracts"
            className="text-sm font-medium text-orange-400"
          >
            Contracts
          </Link>

          <Link
            href="/sources"
            className="text-sm text-zinc-400 hover:text-orange-400"
          >
            Sources
          </Link>
        </nav>

        <header className="mt-10">
          <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
            2026–27 Season
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            Player Contracts
          </h1>

          <p className="mt-3 max-w-3xl text-zinc-400">
            Review salaries, contract length, expiration year and
            upcoming free agents.
          </p>
        </header>

        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          <SummaryCard
            title="Displayed Players"
            value={String(filteredPlayers.length)}
          />

          <SummaryCard
            title="Combined Salary"
            value={formatCurrency(totalSalary)}
          />

          <SummaryCard
            title="Upcoming Free Agents"
            value={String(upcomingFreeAgents.length)}
          />
        </section>

        <section className="mt-10 flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5 lg:flex-row">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search player or team..."
            className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm outline-none placeholder:text-zinc-600 focus:border-orange-500"
          />

          <select
            value={teamFilter}
            onChange={(event) => setTeamFilter(event.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm outline-none"
          >
            <option value="ALL">All Teams</option>

            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>

          <select
            value={sortOption}
            onChange={(event) =>
              setSortOption(event.target.value as SortOption)
            }
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm outline-none"
          >
            <option value="salary-high">
              Highest Salary
            </option>
            <option value="salary-low">
              Lowest Salary
            </option>
            <option value="contract-end">
              Earliest Expiration
            </option>
          </select>
        </section>

        <section className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-6 py-4">Player</th>
                <th className="px-6 py-4">Team</th>
                <th className="px-6 py-4">Position</th>
                <th className="px-6 py-4">Salary</th>
                <th className="px-6 py-4">Remaining</th>
                <th className="px-6 py-4">Expiration</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-800">
              {filteredPlayers.map((player) => {
                const isUpcomingFreeAgent =
                  player.contractEndYear <= 2027;

                return (
                  <tr
                    key={player.id}
                    className="bg-zinc-950 transition-colors hover:bg-zinc-900"
                  >
                    <td className="px-6 py-5">
                      <Link
                        href={`/players/${player.id}`}
                        className="font-medium hover:text-orange-400"
                      >
                        {player.name}
                      </Link>
                    </td>

                    <td className="px-6 py-5 text-zinc-300">
                      {player.teamAbbreviation}
                    </td>

                    <td className="px-6 py-5 text-zinc-300">
                      {player.position}
                    </td>

                    <td className="px-6 py-5">
                      {formatCurrency(player.salary)}
                    </td>

                    <td className="px-6 py-5 text-zinc-300">
                      {player.contractYears}{" "}
                      {player.contractYears === 1 ? "year" : "years"}
                    </td>

                    <td className="px-6 py-5">
                      {player.contractEndYear}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={
                          isUpcomingFreeAgent
                            ? "rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400"
                            : "rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400"
                        }
                      >
                        {isUpcomingFreeAgent
                          ? "Upcoming FA"
                          : "Under Contract"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredPlayers.length === 0 && (
            <p className="bg-zinc-950 px-6 py-12 text-center text-zinc-500">
              No matching players found.
            </p>
          )}
        </section>

        <p className="mt-5 text-xs text-zinc-500">
          Prototype contract data. Verify final figures using the
          listed external sources.
        </p>
      </div>
    </main>
  );
}

type SummaryCardProps = {
  title: string;
  value: string;
};

function SummaryCard({ title, value }: SummaryCardProps) {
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