import { players } from "@/data/players";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamSalaries } from "@/data/teams";

type TeamPageProps = {
    params: Promise<{
        abbreviation: string;
    }>;
};

export default async function TeamPage({ params }: TeamPageProps) {
    const { abbreviation } = await params;

    const team = teamSalaries.find(
        (item) =>
            item.abbreviation.toLowerCase() === abbreviation.toLowerCase()
    );

    if (!team) {
        notFound();
    }
    const teamPlayers = players.filter(
        (player) =>
            player.teamAbbreviation.toLowerCase() ===
            team.abbreviation.toLowerCase()
    );

    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                    ← Back to Dashboard
                </Link>

                <div className="mt-10">
                    <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
                        {team.abbreviation}
                    </p>

                    <h1 className="mt-2 text-4xl font-bold tracking-tight">
                        {team.team}
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        Team salary and financial overview
                    </p>
                </div>

                <section className="mt-10 grid gap-5 sm:grid-cols-3">
                    <SalaryCard
                        title="Total Payroll"
                        value={formatCurrency(team.payroll)}
                    />

                    <SalaryCard
                        title="Cap Space"
                        value={formatCurrency(team.capSpace)}
                        valueClassName={
                            team.capSpace >= 0 ? "text-emerald-400" : "text-red-400"
                        }
                    />

                    <SalaryCard
                        title="Luxury Tax"
                        value={formatCurrency(team.luxuryTax)}
                    />
                </section>
                <section className="mt-14">
                    <div>
                        <h2 className="text-2xl font-semibold">Player Roster</h2>
                        <p className="mt-1 text-sm text-zinc-400">
                            Current sample roster and salary information
                        </p>
                    </div>

                    <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
                        <table className="w-full text-left">
                            <thead className="bg-zinc-900 text-xs uppercase tracking-wider text-zinc-400">
                                <tr>
                                    <th className="px-6 py-4">Player</th>
                                    <th className="px-6 py-4">Position</th>
                                    <th className="px-6 py-4">Age</th>
                                    <th className="px-6 py-4">Salary</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-zinc-800">
                                {teamPlayers.map((player) => (
                                    <tr
                                        key={player.id}
                                        className="transition-colors hover:bg-zinc-900"
                                    >
                                        <td className="px-6 py-5">
                                            <Link
                                                href={`/players/${player.id}`}
                                                className="font-medium transition-colors hover:text-green-400"
                                            >
                                                {player.name}
                                            </Link>
                                        </td>
                                        <td className="px-6 py-5 text-zinc-300">
                                            {player.position}
                                        </td>
                                        <td className="px-6 py-5 text-zinc-300">
                                            {player.age}
                                        </td>
                                        <td className="px-6 py-5">
                                            {formatCurrency(player.salary)}
                                        </td>
                                    </tr>
                                ))}

                                {teamPlayers.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-10 text-center text-zinc-500"
                                        >
                                            No player data available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </main>
    );
}

type SalaryCardProps = {
    title: string;
    value: string;
    valueClassName?: string;
};

function SalaryCard({
    title,
    value,
    valueClassName = "text-white",
}: SalaryCardProps) {
    return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">{title}</p>
            <p className={`mt-3 text-2xl font-semibold ${valueClassName}`}>
                {value}
            </p>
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