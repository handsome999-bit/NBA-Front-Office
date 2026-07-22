export type TeamSalary = {
  id: number;
  team: string;
  abbreviation: string;
  payroll: number;
  capSpace: number;
  luxuryTax: number;
};

export const teamSalaries: TeamSalary[] = [
  {
    id: 1,
    team: "Boston Celtics",
    abbreviation: "BOS",
    payroll: 198500000,
    capSpace: -58400000,
    luxuryTax: 49300000,
  },
  {
    id: 2,
    team: "Golden State Warriors",
    abbreviation: "GSW",
    payroll: 176200000,
    capSpace: -36100000,
    luxuryTax: 27000000,
  },
  {
    id: 3,
    team: "Los Angeles Lakers",
    abbreviation: "LAL",
    payroll: 169800000,
    capSpace: -29400000,
    luxuryTax: 20600000,
  },
  {
    id: 4,
    team: "Oklahoma City Thunder",
    abbreviation: "OKC",
    payroll: 132400000,
    capSpace: 8000000,
    luxuryTax: 0,
  },
];