// ---- name lookups (cached so each name is only fetched once) ----
const taxonCache = {};
const annotationCache = {};

function findTaxonId(name) {
  if (!taxonCache[name]) {
    taxonCache[name] = (async function () {
      const response = await fetch(apiUrl + "/taxa?is_active=true&per_page=30&q=" + encodeURIComponent(name));
      const data = await response.json();
      const match = data.results.find(function (t) {
        return t.name.toLowerCase() === name.toLowerCase();
      });
      if (!match) {
        throw new Error("Couldn't find a taxon called \"" + name + "\" on iNaturalist. Check the spelling in achievements.js.");
      }
      return match.id;
    })();
  }
  return taxonCache[name];
}

function findAnnotation(termLabel, valueLabel) {
  const key = termLabel + "|" + valueLabel;
  if (!annotationCache[key]) {
    annotationCache[key] = (async function () {
      const response = await fetch(apiUrl + "/controlled_terms");
      const data = await response.json();
      const term = data.results.find(function (t) {
        return t.label.toLowerCase() === termLabel.toLowerCase();
      });
      const value = term && term.values.find(function (v) {
        return v.label.toLowerCase() === valueLabel.toLowerCase();
      });
      if (!value) {
        throw new Error("Couldn't find the annotation \"" + termLabel + " = " + valueLabel + "\".");
      }
      return { termId: term.id, valueId: value.id };
    })();
  }
  return annotationCache[key];
}

// turns a mix of ids and names into a comma-separated list of ids
async function toTaxonList(ids, names) {
  const fromNames = await Promise.all((names || []).map(findTaxonId));
  return (ids || []).concat(fromNames).join(",");
}

// Asks iNaturalist how many observations (or species) this user has for one achievement
async function getCount(achievement, userLogin) {
  const params = new URLSearchParams({
    user_id: userLogin,
    project_id: achievement.projectId,
    per_page: 1
  });

  const include = await toTaxonList(
    achievement.taxonId ? [achievement.taxonId] : [],
    achievement.taxa
  );
  if (include) {
    params.set("taxon_id", include);
  }

  const exclude = await toTaxonList([], achievement.excludeTaxa);
  if (exclude) {
    params.set("without_taxon_id", exclude);
  }

  if (achievement.annotation) {
    const a = await findAnnotation(achievement.annotation.term, achievement.annotation.value);
    params.set("term_id", a.termId);
    params.set("term_value_id", a.valueId);
  }

  if (achievement.researchGrade) {
    params.set("quality_grade", "research");
  }

  let path = "/observations";
  if (achievement.type === "species") {
    path = "/observations/species_counts";
  }

  const response = await fetch(apiUrl + path + "?" + params);
  if (!response.ok) {
    throw new Error("iNaturalist said " + response.status + " when checking \"" + achievement.name + "\". Make sure its projectId in achievements.js matches your project's address.");
  }
  const data = await response.json();
  return data.total_results;
}
