"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { players } from "@/data/players";
import { teamSalaries } from "@/data/teams";

export default function TradeMachinePage() {
    const [firstPlayerId, setFirstPlayerId] = useState("");
    const [secondPlayerId, setSecondPlayerId] = useState("");
    const [tradeMessage, setTradeMessage] = useState("");
    const [tradeHistory, setTradeHistory] = useState<TradeRecord[]>([]);
    const [historySearch, setHistorySearch] = useState("");
    const [historySort, setHistorySort] = useState("newest");
    useEffect(() => {
        const savedHistory = localStorage.getItem("tradeHistory");

        if (!savedHistory) {
            return;
        }

        try {
            const parsedHistory = JSON.parse(savedHistory) as TradeRecord[];
            setTradeHistory(parsedHistory);
        } catch {
            localStorage.removeItem("tradeHistory");
        }
    }, []);
    const filteredTradeHistory = tradeHistory.filter((trade) => {
        const searchTerm = historySearch.trim().toLowerCase();

        if (!searchTerm) {
            return true;
        }

        return (
            trade.firstPlayerName.toLowerCase().includes(searchTerm) ||
            trade.secondPlayerName.toLowerCase().includes(searchTerm) ||
            trade.firstTeam.toLowerCase().includes(searchTerm) ||
            trade.secondTeam.toLowerCase().includes(searchTerm)
        );
    });
    const sortedTradeHistory = [...filteredTradeHistory].sort((a, b) => {
        if (historySort === "oldest") {
            return a.id - b.id;
        }

        if (historySort === "salary-high") {
            return b.salaryDifference - a.salaryDifference;
        }

        if (historySort === "salary-low") {
            return a.salaryDifference - b.salaryDifference;
        }

        return b.id - a.id;
    });
    const firstPlayer = players.find(
        (player) => player.id === Number(firstPlayerId)
    );

    const secondPlayer = players.find(
        (player) => player.id === Number(secondPlayerId)
    );

    const salaryDifference =
        firstPlayer && secondPlayer
            ? firstPlayer.salary - secondPlayer.salary
            : null;
    const higherSalary =
        firstPlayer && secondPlayer
            ? Math.max(firstPlayer.salary, secondPlayer.salary)
            : null;

    const salaryDifferencePercentage =
        salaryDifference !== null && higherSalary
            ? Math.abs(salaryDifference) / higherSalary
            : null;
    const isSameTeam =
        firstPlayer &&
        secondPlayer &&
        firstPlayer.teamAbbreviation === secondPlayer.teamAbbreviation;
    const isSalaryMatch =
        salaryDifferencePercentage !== null &&
        salaryDifferencePercentage <= 0.25 &&
        !isSameTeam;
    function handleFirstPlayerChange(id: string) {
        const selectedPlayer = players.find(
            (player) => player.id === Number(id)
        );

        if (
            selectedPlayer &&
            secondPlayer &&
            selectedPlayer.teamAbbreviation === secondPlayer.teamAbbreviation
        ) {
            setSecondPlayerId("");
        }

        setFirstPlayerId(id);
    }

    function handleSecondPlayerChange(id: string) {
        setTradeMessage("");
        const selectedPlayer = players.find(
            (player) => player.id === Number(id)
        );

        if (
            selectedPlayer &&
            firstPlayer &&
            selectedPlayer.teamAbbreviation === firstPlayer.teamAbbreviation
        ) {
            setFirstPlayerId("");
        }

        setSecondPlayerId(id);
    }
    function handleProposeTrade() {
        if (
            !firstPlayer ||
            !secondPlayer ||
            !isSalaryMatch ||
            salaryDifference === null
        ) {
            return;
        }

        const newTrade: TradeRecord = {
            id: Date.now(),
            firstPlayerName: firstPlayer.name,
            secondPlayerName: secondPlayer.name,
            firstTeam: firstPlayer.teamAbbreviation,
            secondTeam: secondPlayer.teamAbbreviation,
            salaryDifference: Math.abs(salaryDifference),
            createdAt: new Date().toISOString(),
        };

        setTradeHistory((previousHistory) => {
            const updatedHistory = [newTrade, ...previousHistory];

            localStorage.setItem(
                "tradeHistory",
                JSON.stringify(updatedHistory)
            );

            return updatedHistory;
        });

        setTradeMessage(
            `Trade proposed: ${firstPlayer.name} for ${secondPlayer.name}.`
        );
    }
    function handleDeleteTrade(tradeId: number) {
        setTradeHistory((previousHistory) => {
            const updatedHistory = previousHistory.filter(
                (trade) => trade.id !== tradeId
            );

            localStorage.setItem(
                "tradeHistory",
                JSON.stringify(updatedHistory)
            );

            return updatedHistory;
        });
    }
    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-5xl">
                <section>
                    <p className="text-sm font-medium uppercase tracking-widest text-orange-500">
                        Roster Tools
                    </p>

                    <h1 className="mt-2 text-4xl font-bold tracking-tight">
                        Trade Machine
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        Select two players to compare their salaries.
                    </p>
                </section>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    <PlayerSelector
                        label="Team A sends"
                        value={firstPlayerId}
                        disabledPlayerId={secondPlayerId}
                        onChange={handleFirstPlayerChange}
                    />

                    <PlayerSelector
                        label="Team B sends"
                        value={secondPlayerId}
                        disabledPlayerId={firstPlayerId}
                        onChange={handleSecondPlayerChange}
                    />
                </section>
                <div className="mt-4 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => {
                            setTradeMessage("");
                            const previousFirstPlayerId = firstPlayerId;

                            setFirstPlayerId(secondPlayerId);
                            setSecondPlayerId(previousFirstPlayerId);
                        }}
                        disabled={!firstPlayerId && !secondPlayerId}
                        className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Swap Sides
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setFirstPlayerId("");
                            setSecondPlayerId("");
                        }}
                        disabled={!firstPlayerId && !secondPlayerId}
                        className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Clear Trade
                    </button>
                </div>
                {firstPlayer && secondPlayer && salaryDifference !== null && (
                    <section className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                        <h2 className="text-xl font-semibold">Trade Summary</h2>

                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                            <PlayerSummary player={firstPlayer} />
                            <PlayerSummary player={secondPlayer} />
                        </div>

                        <div className="mt-6 border-t border-zinc-800 pt-6">
                            <p className="text-sm text-zinc-400">Salary difference</p>

                            <p className="mt-2 text-2xl font-semibold text-orange-500">
                                {formatCurrency(Math.abs(salaryDifference))}
                            </p>

                            <p className="mt-2 text-sm text-zinc-400">
                                {salaryDifference === 0
                                    ? "Both players have the same salary."
                                    : salaryDifference > 0
                                        ? `${firstPlayer.name} earns more.`
                                        : `${secondPlayer.name} earns more.`}
                            </p>
                        </div>
                        <div
                            className={`mt-6 rounded-lg border p-5 ${isSalaryMatch
                                ? "border-emerald-900 bg-emerald-950/40"
                                : "border-red-900 bg-red-950/40"
                                }`}
                        >
                            <p
                                className={`font-semibold ${isSalaryMatch ? "text-emerald-400" : "text-red-400"
                                    }`}
                            >
                                {isSameTeam
                                    ? "Players from the same team cannot be traded with each other."
                                    : isSalaryMatch
                                        ? "Trade passes simplified salary matching."
                                        : "Trade fails simplified salary matching."}
                            </p>

                            <p className="mt-2 text-sm text-zinc-400">
                                Salary difference:{" "}
                                {salaryDifferencePercentage !== null
                                    ? `${(salaryDifferencePercentage * 100).toFixed(1)}%`
                                    : "Unavailable"}
                            </p>

                            {!isSalaryMatch && (
                                <p className="mt-2 text-sm text-zinc-400">
                                    {isSameTeam
                                        ? "Select players from two different teams."
                                        : "Try selecting players whose salaries differ by no more than 25%."}
                                </p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={handleProposeTrade}
                            disabled={!isSalaryMatch}
                            className="mt-6 w-full rounded-lg bg-orange-500 px-5 py-3 font-medium text-white transition-colors hover:bg-orange-400 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
                        >
                            Propose Trade
                        </button>

                        {tradeMessage && (
                            <div className="mt-4 rounded-lg border border-emerald-900 bg-emerald-950/40 p-4">
                                <p className="font-medium text-emerald-400">
                                    {tradeMessage}
                                </p>
                            </div>
                        )}
                    </section>
                )}
                {tradeHistory.length > 0 && (
                    <section className="mt-12">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-semibold">Trade History</h2>

                            <button
                                type="button"
                                onClick={() => {
                                    setTradeHistory([]);
                                    localStorage.removeItem("tradeHistory");
                                }}
                                className="text-sm text-zinc-400 transition-colors hover:text-red-400"
                            >
                                Clear History
                            </button>
                        </div>
                        <input
                            type="search"
                            value={historySearch}
                            onChange={(event) => setHistorySearch(event.target.value)}
                            placeholder="Search player or team..."
                            className="mt-5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-orange-500"
                        />
                        <select
                            value={historySort}
                            onChange={(event) => setHistorySort(event.target.value)}
                            className="mt-3 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-orange-500"
                        >
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="salary-high">
                                Highest salary difference
                            </option>
                            <option value="salary-low">
                                Lowest salary difference
                            </option>
                        </select>
                        {filteredTradeHistory.length === 0 && (
                            <p className="mt-5 rounded-lg border border-zinc-800 bg-zinc-900 p-5 text-sm text-zinc-400">
                                No matching trades found.
                            </p>
                        )}
                        <div className="mt-5 space-y-4">
                            {sortedTradeHistory.map((trade) => (
                                <div
                                    key={trade.id}
                                    className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-medium">
                                                {trade.firstPlayerName}
                                                <span className="mx-2 text-zinc-500">↔</span>
                                                {trade.secondPlayerName}
                                            </p>

                                            <p className="mt-1 text-sm text-zinc-400">
                                                {trade.firstTeam} ↔ {trade.secondTeam}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteTrade(trade.id)}
                                            className="text-sm text-zinc-500 transition-colors hover:text-red-400"
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    <p className="mt-3 text-sm text-orange-400">
                                        Salary difference: {formatCurrency(trade.salaryDifference)}
                                    </p>

                                    <p className="mt-2 text-xs text-zinc-500">
                                        {trade.createdAt
                                            ? new Date(trade.createdAt).toLocaleString()
                                            : "Created before timestamps were added"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
type TradeRecord = {
    id: number;
    firstPlayerName: string;
    secondPlayerName: string;
    firstTeam: string;
    secondTeam: string;
    salaryDifference: number;
    createdAt: string;
};
type PlayerSelectorProps = {
    label: string;
    value: string;
    disabledPlayerId: string;
    onChange: (id: string) => void;
};

function PlayerSelector({
    label,
    value,
    disabledPlayerId,
    onChange,
}: PlayerSelectorProps) {
    return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <label className="text-sm font-medium text-zinc-300">
                {label}
            </label>

            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="mt-3 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-orange-500"
            >
                <option value="">Select a player</option>

                {players.map((player) => (
                    <option
                        key={player.id}
                        value={player.id}
                        disabled={String(player.id) === disabledPlayerId}
                    >
                        {player.name} — {player.teamAbbreviation} · {player.position}
                    </option>
                ))}
            </select>
        </div>
    );
}

type Player = (typeof players)[number];

function PlayerSummary({ player }: { player: Player }) {
    const team = teamSalaries.find(
        (item) => item.abbreviation === player.teamAbbreviation
    );

    return (
        <div className="rounded-lg bg-zinc-950 p-5">
            <Link
                href={`/players/${player.id}`}
                className="text-lg font-semibold hover:text-orange-400"
            >
                {player.name}
            </Link>

            <p className="mt-1 text-sm text-zinc-400">
                {team?.team ?? player.teamAbbreviation} · {player.position}
            </p>

            <p className="mt-4 text-xl font-medium">
                {formatCurrency(player.salary)}
            </p>
            <p className="mt-3 text-sm text-zinc-400">
                Age: {player.age}
            </p>

            <p className="mt-1 text-sm text-zinc-400">
                Overall: {player.overallRating}
            </p>

            <p className="mt-1 text-sm text-zinc-400">
                Contract remaining: {player.contractYears}{" "}
                {player.contractYears === 1 ? "year" : "years"}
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