// Projects, newest first. Each one should match its GitHub repo.
//
// Fields:
//   title       (required) project name
//   description (required) one or two plain sentences
//   tags        (required) languages and tools, shown as "Built with ..."
//   links       (required) at least one of: repo, live
//   year        (optional) year the work started
//   note        (optional) short context, e.g. "group project for CSC 322"
//   image, alt  (optional) chart shown on the card, and a sentence describing it

export const projects = [
  {
    title: "Do manager changes predict relegation?",
    description: "We built logistic regression models on 520 Premier League club-seasons (2000–01 to 2025–26) to see whether a mid-season manager change helps predict relegation. Clubs that change managers do go down more often, but once you know their points and goal difference after 25 games, the manager data adds nothing.",
    tags: ["Python", "pandas", "scikit-learn", "Jupyter"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/epl-manager-change-analysis",
    },
    image: "images/charts/manager-change.svg",
    alt: "Bar chart: 30% of clubs that changed manager were relegated against 11% that didn't, but among the bottom six after 25 games it's 51% against 45%.",
    year: "2026",
    note: "group project for CSC 322",
  },
  {
    title: "BSU professor salary vs. rating",
    description: "I matched 175 Bridgewater State professors' 2025 salaries from the state payroll with their Rate My Professors scores. A linear regression in R found no real link between the two (r² = 0.0055, p = 0.328).",
    tags: ["R", "R Markdown", "Vega-Lite"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/BSU-Professors-Salary-vs-Professors-Rating",
      live: "https://nicolas-nogueira.github.io/BSU-Professors-Salary-vs-Professors-Rating/Prof%20Salary%20vs%20Prof%20Rating%20BSU/dashboard.html",
    },
    image: "images/charts/bsu-salary.svg",
    alt: "Scatter plot of 175 professors' salaries against their ratings, with an almost flat trend line.",
    year: "2026",
  },
  {
    title: "Premier League 2024–25 dashboard",
    description: "An interactive dashboard of the 2024–25 season: each team's league position by gameweek, plus goals scored and conceded, broken down by scorer and opponent. We changed it based on feedback from a user study.",
    tags: ["Vega-Lite", "Python", "pandas", "HTML"],
    links: {
      repo: "https://github.com/Remmie08/Data_vis_final_project",
      live: "https://stonehill-csc321.github.io/assets/PremierLeague/final_vega_lite.html",
    },
    image: "images/charts/positions-by-gameweek.svg",
    alt: "Line chart of every team's league position across the 38 gameweeks of 2024–25, with Liverpool highlighted at the top.",
    year: "2025",
    note: "group project for CSC 321",
  },
  {
    title: "Predicting the 2024–25 Premier League table",
    description: "I scraped ten seasons of team stats from FBref and trained a random forest on early-season form to predict the final 2024–25 table. It picked Liverpool as champions and got all three relegated teams right, but was off by 4.8 places per team on average.",
    tags: ["Python", "pandas", "scikit-learn", "matplotlib", "Jupyter"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/Predicting-premier-league-table-for-2024-2025",
    },
    image: "images/charts/predicted-vs-actual.svg",
    alt: "Dot plot comparing each team's predicted and actual 2024–25 finish. Liverpool and the bottom four match exactly; Man City, Chelsea and Wolves miss by 10 or more places.",
    year: "2025",
  },
  {
    title: "Card-counting blackjack agent",
    description: "A simulation of 100 rounds of six-deck blackjack with two players. One plays basic strategy and sizes its bets from a Hi-Lo true count; the other hits or stands at random. It plots both bankrolls over time.",
    tags: ["Python", "matplotlib"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/Counting-BJ",
    },
    image: "images/charts/blackjack-bankroll.svg",
    alt: "Line chart from one run: the card-counting agent's bankroll climbs from $500 to around $700 over 100 rounds, while the random player goes broke by round 10.",
    year: "2025",
  },
];
