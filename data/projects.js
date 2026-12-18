// Projects, newest first. Each one should match its GitHub repo.
//
// Fields:
//   title       (required) project name
//   description (required) one or two plain sentences
//   tags        (required) languages and tools, shown as "Built with ..."
//   links       (required) at least one of: repo, live
//   year        (optional) year the work started
//   note        (optional) short context, e.g. "group project for CSC 322"
//   image, alt  (optional) a chart from the project's repo, and a sentence describing it

export const projects = [
  {
    title: "Do manager changes predict relegation?",
    description: "We built logistic regression models on 520 Premier League club-seasons (2000–01 to 2025–26) to see whether a mid-season manager change helps predict relegation. Clubs that change managers do go down more often, but once you know their points and goal difference after 25 games, the manager data adds nothing.",
    tags: ["Python", "pandas", "scikit-learn", "Jupyter"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/epl-manager-change-analysis",
    },
    image: "images/charts/manager-change-relegation.png",
    alt: "Two bar charts of relegation rate with and without a manager change. All clubs: 29.6% with a change against 10.9% without. Bottom six after 25 games: 50.8% against 45.1%.",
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
    image: "images/charts/bsu-salary-vs-rating.png",
    alt: "Scatter plot of salary against Rate My Professors rating for 175 professors, with a nearly flat regression line.",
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
    image: "images/charts/dashboard-positions.jpg",
    alt: "Line chart from the dashboard showing every team's league position across the 38 gameweeks, one color per team.",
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
    image: "images/pred-vs-actual-2024-25.png",
    alt: "Bar chart of predicted against actual 2024–25 finishing position for all 20 Premier League teams.",
    year: "2025",
  },
  {
    title: "Card-counting blackjack agent",
    description: "A simulation of 100 rounds of six-deck blackjack with two players. One plays basic strategy and sizes its bets from a Hi-Lo true count; the other hits or stands at random. It plots both bankrolls over time.",
    tags: ["Python", "matplotlib"],
    links: {
      repo: "https://github.com/Nicolas-Nogueira/Counting-BJ",
    },
    image: "images/bankroll-counting-agent-vs-random-agent.png",
    alt: "Line chart of both bankrolls over 100 games: the counting agent finishes near $1,000 and the random agent goes broke around game 45.",
    year: "2025",
  },
];
