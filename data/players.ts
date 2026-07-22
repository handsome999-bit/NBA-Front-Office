export type Player = {
  id: number;
  name: string;
  teamAbbreviation: string;
  position: string;
  age: number;
  salary: number;
  contractYears: number;
  contractEndYear: number;
  overallRating: number;

  ratingSource: string;
  ratingUpdatedAt: string;
  statsSource: string;
  contractSource: string;
  dataUpdatedAt: string;
};

export const players: Player[] = [
  {
    id: 1,
    name: "Jayson Tatum",
    teamAbbreviation: "BOS",
    position: "SF",
    age: 28,
    salary: 54126000,
    contractYears: 5,
    contractEndYear: 2031,
    overallRating: 95,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
  {
    id: 2,
    name: "Jaylen Brown",
    teamAbbreviation: "BOS",
    position: "SG",
    age: 29,
    salary: 53142000,
    contractYears: 3,
    contractEndYear: 2029,
    overallRating: 91,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
  {
    id: 3,
    name: "Stephen Curry",
    teamAbbreviation: "GSW",
    position: "PG",
    age: 38,
    salary: 59607000,
    contractYears: 1,
    contractEndYear: 2027,
    overallRating: 93,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
  {
    id: 4,
    name: "Draymond Green",
    teamAbbreviation: "GSW",
    position: "PF",
    age: 36,
    salary: 25893000,
    contractYears: 1,
    contractEndYear: 2027,
    overallRating: 83,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
  {
    id: 5,
    name: "Luka Doncic",
    teamAbbreviation: "LAL",
    position: "PG",
    age: 27,
    salary: 48967000,
    contractYears: 2,
    contractEndYear: 2028,
    overallRating: 97,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
  {
    id: 6,
    name: "Shai Gilgeous-Alexander",
    teamAbbreviation: "OKC",
    position: "PG",
    age: 28,
    salary: 40807000,
    contractYears: 5,
    contractEndYear: 2031,
    overallRating: 97,

    ratingSource: "NBA 2K26",
    ratingUpdatedAt: "2026-07-22",
    statsSource: "NBA.com",
    contractSource: "Spotrac",
    dataUpdatedAt: "2026-07-22",
  },
];