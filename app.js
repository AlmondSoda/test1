const apiUrl = "https://api.inaturalist.org/v1";

//1 request per second
const MAX_AT_ONCE = 2;          // how many requests run at the same time
const DELAY_BETWEEN_MS = 700;   // pause after each request

const form = document.getElementById("user-form");
const input = document.getElementById("username");
const message = document.getElementById("message");
const results = document.getElementById("results");
const afterNote = document.getElementById("after-note");

document.getElementById("site-title").textContent = siteTitle;
document.title = siteTitle;

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const username = input.value.trim();
  if (username) {
    showAchievements(username);
  }
});

// Lets you share a link like yoursite.onrender.com/?user=someusername
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("user")) {
  input.value = urlParams.get("user");
  showAchievements(input.value);
}

const sleep = function (ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
};

// fetch that waits and retries if iNaturalist says "slow down"
async function politeFetch(url) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const response = await fetch(url);
    if (response.status !== 429) {
      return response;
    }
    await sleep(1500 * (attempt + 1));
  }
  throw new Error("iNaturalist is rate-limiting requests. Wait a minute and try again.");
}

// runs fn over items, only a few at a time
async function limitedMap(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return out;
}

// Looks for an iNaturalist user whose login matches what was typed
async function findUser(username) {
  const response = await politeFetch(apiUrl + "/users/autocomplete?q=" + encodeURIComponent(username));
  const data = await response.json();
  return data.results.find(function (user) {
    return user.login.toLowerCase() === username.toLowerCase();
  });
}

// Asks iNaturalist how many observations (or species) this user has for one achievement
async function getCount(achievement, userLogin) {
  const params = new URLSearchParams({
    user_id: userLogin,
    project_id: achievement.projectId,
    per_page: 1
  });
  if (achievement.taxonIds) {
    params.set("taxon_id", achievement.taxonIds.join(","));
  }
  if (achievement.excludeTaxonIds) {
    params.set("without_taxon_id", achievement.excludeTaxonIds.join(","));
  }
  if (achievement.annotation) {
    params.set("term_id", achievement.annotation.termId);
    params.set("term_value_id", achievement.annotation.valueId);
  }
  if (achievement.researchGrade) {
    params.set("quality_grade", "research");
  }

  let path = "/observations";
  if (achievement.type === "species") {
    path = "/observations/species_counts";
  }

  const response = await politeFetch(apiUrl + path + "?" + params);
  if (!response.ok) {
    throw new Error("iNaturalist said " + response.status + " when checking \"" + achievement.name + "\".");
  }
  const data = await response.json();
  return data.total_results;
}

function makeCard(achievement, count, done) {
  const shown = Math.min(count, achievement.goal);
  const percent = Math.round((shown / achievement.goal) * 100);

  const card = document.createElement("div");
  card.className = done ? "card done" : "card";
  let imageHtml = "";
  if (achievement.image) {
    // if the file is missing, the onerror part just removes the broken image
    imageHtml = '<img src="' + achievement.image + '" alt="" onerror="this.remove()">';
  }

  card.innerHTML =
    imageHtml +
    "<h3>" + achievement.name + "</h3>" +
    "<p>" + achievement.description + "</p>" +
    '<div class="bar"><div class="fill" style="width: ' + percent + '%"></div></div>' +
    "<small>" + (done ? "Completed" : shown + " of " + achievement.goal) + "</small>";
  return card;
}

// One titled section holding all the cards for a category
function makeCategory(name, description, items, image) {
  const earned = items.filter(function (item) { return item.done; }).length;

  const section = document.createElement("section");
  section.className = earned === items.length ? "category complete" : "category";

  const head = document.createElement("div");
  head.className = "category-head";

  if (image) {
    const picture = document.createElement("img");
    picture.className = "category-image";
    picture.src = image;
    picture.alt = "";
    // if the file is missing, just remove the broken image
    picture.onerror = function () { picture.remove(); };
    head.appendChild(picture);
  }

  const title = document.createElement("h2");
  title.textContent = name;
  const tally = document.createElement("span");
  tally.className = "category-count";
  tally.textContent = earned + " of " + items.length;
  head.appendChild(title);
  head.appendChild(tally);
  section.appendChild(head);

  if (description) {
    const blurb = document.createElement("p");
    blurb.className = "category-desc";
    blurb.textContent = description;
    section.appendChild(blurb);
  }

  const cards = document.createElement("div");
  cards.className = "cards";
  items.forEach(function (item) {
    cards.appendChild(makeCard(item.achievement, item.count, item.done));
  });
  section.appendChild(cards);
  return section;
}

async function showAchievements(username) {
  results.innerHTML = "";
  afterNote.hidden = true;   // hide the note until the achievements are showing

  // achievements.js lists any taxa that still have an ID of 0
  if (missingIds.length) {
    message.textContent = "Some taxon IDs are still missing in achievements.js: " + missingIds.join(", ") + ". Open find-ids.html to look them up.";
    return;
  }

  message.textContent = "Looking up " + username + "...";

  try {
    const user = await findUser(username);
    if (!user) {
      message.textContent = "There's no iNaturalist user called " + username + ". Check the spelling and try again.";
      return;
    }

    // check achievements a few at a time so iNaturalist doesn't throttle us
    let checked = 0;
    const counts = await limitedMap(achievements, MAX_AT_ONCE, async function (achievement) {
      const c = await getCount(achievement, user.login);
      checked++;
      message.textContent = "Checking achievements... " + checked + " of " + achievements.length;
      await sleep(DELAY_BETWEEN_MS);
      return c;
    });

    // sort the achievements into their categories
    let completed = 0;
    const groups = {};
    achievements.forEach(function (achievement, i) {
      const done = counts[i] >= achievement.goal;
      if (done) {
        completed++;
      }
      const name = achievement.category || "Other";
      if (!groups[name]) {
        groups[name] = [];
      }
      groups[name].push({ achievement: achievement, count: counts[i], done: done });
    });

    // show categories in the order listed in achievements.js, then anything left over
    const order = categories.map(function (c) { return c.name; });
    Object.keys(groups).forEach(function (name) {
      if (order.indexOf(name) === -1) {
        order.push(name);
      }
    });

    order.forEach(function (name) {
      if (!groups[name]) {
        return;
      }
      const info = categories.find(function (c) { return c.name === name; });
      results.appendChild(makeCategory(name, info ? info.description : "", groups[name], info ? info.image : ""));
    });

    message.textContent = user.login + " has completed " + completed + " of " + achievements.length + " achievements.";
    afterNote.hidden = false;
  } catch (error) {
    console.log(error);
    message.textContent = "Something went wrong: " + error.message;
  }
}
