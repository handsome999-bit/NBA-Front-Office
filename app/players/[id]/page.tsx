import Link from "next/link";
import { notFound } from "next/navigation";
import { players } from "@/data/players";
import { teamSalaries } from "@/data/teams";

type PlayerPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { id } = await params;

  const player = players.find((item) => item.id === Number(id));

  if (!player) {
    notFound();
  }

  const team = teamSalaries.find(
    (item) => item.abbreviation === player.teamAbbreviation
  );

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href={
            team
              ? `/teams/${team.abbreviation.toLowerCase()}`
              : "/"
          }
          className="text-sm text-zinc-400 transition-colors hover:text-white"
        >
          ← Back to Team
        </Link>

        <section className="mt-10">
          <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
            {player.position} · {player.teamAbbreviation}
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            {player.name}
          </h1>

          <p className="mt-3 text-zinc-400">
            Player profile and contract overview
          </p>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          <InfoCard title="Position" value={player.position} />
          <InfoCard title="Age" value={String(player.age)} />
          <InfoCard
            title="Salary"
            value={formatCurrency(player.salary)}
          />
        </section>

        {team && (
          <section className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">Current Team</p>

            <Link
              href={`/teams/${team.abbreviation.toLowerCase()}`}
              className="mt-2 inline-block text-xl font-semibold transition-colors hover:text-orange-400"
            >
              {team.team}
            </Link>
          </section>
        )}

        <section className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold">
            Contract & Rating
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-zinc-400">
                NBA 2K Overall
              </p>
              <p className="mt-2 text-2xl font-semibold text-orange-500">
                {player.overallRating}
              </p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">
                Contract Remaining
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {player.contractYears}{" "}
                {player.contractYears === 1 ? "year" : "years"}
              </p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">
                Contract End
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {player.contractEndYear}
              </p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">
                Rating Source
              </p>
              <p className="mt-2 text-lg font-semibold">
                {player.ratingSource}
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Updated {player.ratingUpdatedAt}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-800 pt-4 text-sm text-zinc-500">
            <p>Statistics source: {player.statsSource}</p>
            <p className="mt-1">
              Contract source: {player.contractSource}
            </p>
            <p className="mt-1">
              Data updated: {player.dataUpdatedAt}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

type InfoCardProps = {
  title: string;
  value: string;
};

function InfoCard({ title, value }: InfoCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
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