// Joyful Jenny Mission Finder: handleMissionSubmit owns the form, findMissions owns searching, and renderMissions owns showing results.

// Mission data lives in one array so titles, topics, and minutes stay together.
const missions = [
  {
    title: "Joyful Sunrise Walk",
    topic: "Joy",
    minutes: 10,
    description: "Step outside, notice the light, and take one gentle walk.",
  },
  {
    title: "Joyful Code Line",
    topic: "Coding",
    minutes: 25,
    description:
      "Type one useful line of code and explain it in your own words.",
  },
  {
    title: "Joyful Dance Break",
    topic: "Movement",
    minutes: 15,
    description: "Put on a song and move until your body feels awake again.",
  },
];

// findMissions searches mission titles only and returns a new array.
function findMissions(missionList, query) {
  const cleanQuery = query.trim().toLowerCase();
  const matches = [];

  // An empty search means show every mission.
  if (cleanQuery === "") {
    for (const mission of missionList) {
      matches.push(mission);
    }
    return matches;
  }

  // Lowercase title matching makes Code, code, and CoDe behave the same.
  for (const mission of missionList) {
    const cleanTitle = mission.title.toLowerCase();
    if (cleanTitle.includes(cleanQuery)) {
      matches.push(mission);
    }
  }

  return matches;
}

// renderMissions clears old results first so stale cards never stay on screen.
function renderMissions(results, missionListElement, resultCountElement) {
  missionListElement.textContent = "";

  for (const mission of results) {
    const item = document.createElement("li");
    const heading = document.createElement("h3");
    const details = document.createElement("p");
    const description = document.createElement("p");

    // textContent shows plain words only, so typed HTML cannot become page code.
    heading.textContent = mission.title;
    details.textContent = `${mission.topic} · ${mission.minutes} minutes`;
    description.textContent = mission.description;

    item.append(heading, details, description);
    missionListElement.append(item);
  }

  resultCountElement.textContent = `Showing ${results.length} of ${missions.length} missions.`;
}

// handleMissionSubmit reads the form, checks the nickname, searches, and renders.
function handleMissionSubmit(event, elements) {
  // preventDefault stops the browser from reloading the page on submit.
  event.preventDefault();

  const nickname = elements.nicknameInput.value.trim();
  const query = elements.searchInput.value;

  // A fictional nickname is required so the visitor does not give private information.
  if (nickname === "") {
    elements.greeting.textContent = "";
    elements.feedback.textContent =
      "Enter a fictional nickname before searching. All missions are shown.";
    renderMissions(missions, elements.missionList, elements.resultCount);
    return;
  }

  const results = findMissions(missions, query);

  // The greeting uses textContent through render-safe plain words.
  elements.greeting.textContent = `Hello, ${nickname}. Joyful Jenny found your next tiny mission.`;

  if (results.length === 0) {
    elements.feedback.textContent =
      "No missions match your title search. Try another title, or submit an empty search.";
  } else {
    elements.feedback.textContent =
      "Choose one tiny mission and take the next right step.";
  }

  renderMissions(results, elements.missionList, elements.resultCount);
}

// Start only on the Mission Finder page, because this script is shared by all pages.
function startMissionFinder() {
  const searchForm = document.querySelector("#search-form");

  if (searchForm === null) {
    return;
  }

  const elements = {
    nicknameInput: document.querySelector("#nickname-input"),
    searchInput: document.querySelector("#search-input"),
    greeting: document.querySelector("#greeting"),
    feedback: document.querySelector("#feedback"),
    resultCount: document.querySelector("#result-count"),
    missionList: document.querySelector("#mission-list"),
  };

  // Show all missions first so the visitor sees the whole shape before searching.
  elements.feedback.textContent =
    "Enter a fictional nickname, then search by mission title.";
  renderMissions(missions, elements.missionList, elements.resultCount);

  // One listener calls one named function, so the flow stays easy to explain.
  searchForm.addEventListener("submit", function (event) {
    handleMissionSubmit(event, elements);
  });
}

startMissionFinder();
