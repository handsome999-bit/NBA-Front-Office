import Link from "next/link";

const sources = [
    {
        category: "Player information and statistics",
        name: "NBA Official Stats",
        url: "https://www.nba.com/stats",
        description:
            "Player positions, biographical information and regular-season statistics.",
    },
    {
        category: "Contracts and salaries",
        name: "Spotrac",
        url: "https://www.spotrac.com/nba/contracts",
        description:
            "Player salary, contract length, free-agency year and team payroll information.",
    },
    {
        category: "Salary-cap rules",
        name: "NBA Official News",
        url: "https://www.nba.com/news",
        description:
            "Official salary-cap announcements and league transaction information.",
    },
    {
        category: "Player overall ratings",
        name: "NBA 2K Ratings",
        url: "https://nba.2k.com/ratings/",
        description:
            "NBA 2K overall ratings. These are video-game ratings, not official NBA performance metrics.",
    },
];

export default function SourcesPage() {
    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="text-sm text-zinc-400 transition-colors hover:text-orange-400"
                >
                    ← Back to dashboard
                </Link>

                <section className="mt-8">
                    <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
                        Data Transparency
                    </p>

                    <h1 className="mt-2 text-4xl font-bold tracking-tight">
                        Data Sources
                    </h1>

                    <p className="mt-4 max-w-3xl leading-7 text-zinc-400">
                        NBA Front Office combines publicly available basketball,
                        contract and salary-cap information. Every dataset should
                        include its source, season and last-updated date.
                    </p>
                </section>

                <section className="mt-10 grid gap-5 md:grid-cols-2">
                    {sources.map((source) => (
                        <article
                            key={source.name}
                            className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
                        >
                            <p className="text-xs font-medium uppercase tracking-wider text-orange-500">
                                {source.category}
                            </p>

                            <h2 className="mt-2 text-xl font-semibold">
                                {source.name}
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-zinc-400">
                                {source.description}
                            </p>

                            <a
                                href={source.url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-5 inline-block text-sm font-medium text-orange-400 hover:text-orange-300"
                            >
                                Visit source ↗
                            </a>
                        </article>
                    ))}
                </section>

                <section className="mt-10 rounded-xl border border-amber-900/60 bg-amber-950/20 p-6">
                    <h2 className="font-semibold text-amber-300">
                        Important methodology note
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                        NBA 2K ratings are proprietary game evaluations and
                        should not be presented as official NBA statistics.
                        Ratings from different game versions or roster updates
                        must not be mixed.
                    </p>
                </section>

                <p className="mt-8 text-sm text-zinc-500">
                    Dataset status: prototype data · Last reviewed: July 22, 2026
                </p>
            </div>
        </main>
    );
}