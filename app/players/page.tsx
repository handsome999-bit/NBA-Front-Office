"use client";

import { useState } from "react";
import Link from "next/link";
import { players } from "@/data/players";
import { teamSalaries } from "@/data/teams";

export default function PlayersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState<
        "salary-high" | "salary-low" | "name"
    >("salary-high");
    const filteredPlayers = players.filter((player) => {
        const keyword = searchTerm.toLowerCase();

        return (
            player.name.toLowerCase().includes(keyword) ||
            player.teamAbbreviation.toLowerCase().includes(keyword) ||
            player.position.toLowerCase().includes(keyword)
        );
    });
    const sortedPlayers = [...filteredPlayers].sort((a, b) => {
        if (sortOrder === "salary-high") {
            return b.salary - a.salary;
        }

        if (sortOrder === "salary-low") {
            return a.salary - b.salary;
        }

        return a.name.localeCompare(b.name);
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
                        Players
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        Search players by name, team, or position.
                    </p>
                </section>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="Search players..."
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-white outline-none placeholder:text-zinc-500 focus:border-orange-500"
                    />

                    <select
                        value={sortOrder}
                        onChange={(event) =>
                            setSortOrder(
                                event.target.value as
                                | "salary-high"
                                | "salary-low"
                                | "name"
                            )
                        }
                        className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-zinc-300 outline-none focus:border-orange-500"
                    >
                        <option value="salary-high">Highest Salary</option>
                        <option value="salary-low">Lowest Salary</option>
                        <option value="name">Name A–Z</option>
                    </select>
                </div>

                <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
                    <table className="w-full text-left">
                        <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
                            <tr>
                                <th className="px-6 py-4">Player</th>
                                <th className="px-6 py-4">Team</th>
                                <th className="px-6 py-4">Position</th>
                                <th className="px-6 py-4">Salary</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-zinc-800">
                            {sortedPlayers.map((player) => {
                                const team = teamSalaries.find(
                                    (item) =>
                                        item.abbreviation === player.teamAbbreviation
                                );

                                return (
                                    <tr
                                        key={player.id}
                                        className="transition-colors hover:bg-zinc-900"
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
                                            {team ? team.team : player.teamAbbreviation}
                                        </td>

                                        <td className="px-6 py-5 text-zinc-300">
                                            {player.position}
                                        </td>

                                        <td className="px-6 py-5">
                                            {formatCurrency(player.salary)}
                                        </td>
                                    </tr>
                                );
                            })}

                            {sortedPlayers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-6 py-10 text-center text-zinc-500"
                                    >
                                        No players found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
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