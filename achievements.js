const IDS = {
  "Aves": 3,
  "Anatidae": 6912,
  "Anser": 7006,
  "Branta": 7086,
  "Branta canadensis": 7089,
  "Mammalia": 40151,
  "Sciuridae": 45933,
  "Carnivora": 41573,
  "Cervidae": 42158,
  "Amphibia": 20978,
  "Anura": 20979,
  "Caudata": 26718,
  "Reptilia": 26036,
  "Serpentes": 85553,
  "Testudines": 39532,
  "Boreidae": 173350,
  "Crustacea": 85493,
  "Hymenoptera": 47201,
  "Formicidae": 47336,
  "Lepidoptera": 47157,
  "Papilionoidea": 47224,
  "Pinopsida": 136329,
  "Acer": 47727,
  "Quercus": 47851,
  "Betula": 49156,
  "Populus": 47566,
  "Fraxinus": 54806,
  "Ulmus": 53549,
  "Tilia": 54856,
  "Fagus": 49203,
  "Salix": 53453,
  "Carya": 54788,
  "Juglans": 54495,
  "Prunus": 47351,
  "Ostrya": 54772,
  "Carpinus": 54769,
  "Celtis": 54858,
  "Platanus": 49664,
  "Robinia": 56089,
  "Gleditsia": 48498,
  "Aesculus": 53350,
  "Liriodendron": 53580,
  "Larix": 55571,
  "Taxodium": 49667,
  "Sorbus": 48582,
  "Malus": 54500,
  "Amelanchier": 49230,
  "Nyssa": 54804,
  "Catalpa": 50861,
  "Gymnocladus": 54799,
  "Ginkgo": 64355,
  "Morus": 56091,
  "Alnus": 53352,
  "Crataegus": 51148,
  "_dead": {
    "termId": 17,
    "valueId": 19
  }
};

const siteTitle = "wlc BioBlitz Achievements";
const P = "wlc-f26-bioblitz";

// turns names into IDs, and shows a clear error if one is missing
function ids() {
  return Array.prototype.map.call(arguments, function (n) {
    if (!IDS[n]) { throw new Error("No ID for " + n + " in IDS."); }
    return IDS[n];
  });
}

const deciduous = ids("Acer","Quercus","Betula","Populus","Fraxinus","Ulmus","Tilia","Fagus","Salix",
  "Carya","Juglans","Prunus","Ostrya","Carpinus","Celtis","Platanus","Robinia","Gleditsia","Aesculus",
  "Liriodendron","Larix","Taxodium","Sorbus","Malus","Amelanchier","Nyssa","Catalpa","Gymnocladus",
  "Ginkgo","Morus","Alnus","Crataegus");

const achievements = [
  { name: "Not a Canada Goose", description: "Observe a goose that isn't Branta canadensis.",
    projectId: P, type: "observations", goal: 1,
    taxonIds: ids("Anser","Branta"), excludeTaxonIds: ids("Branta canadensis") },
  { name: "Bird Brain", description: "Observe 25 species of birds.",
    projectId: P, type: "species", goal: 25, taxonIds: ids("Aves") },
  { name: "Waterfowl Watcher", description: "Observe 6 waterfowl species.",
    projectId: P, type: "species", goal: 6, taxonIds: ids("Anatidae") },

  { name: "Mammal Maven", description: "Observe 10 mammal species.",
    projectId: P, type: "species", goal: 10, taxonIds: ids("Mammalia") },
  { name: "Nut Hoarder", description: "Observe 3 squirrels.",
    projectId: P, type: "species", goal: 3, taxonIds: ids("Sciuridae") },
  { name: "Carnivore Club", description: "Observe 3 Carnivora.",
    projectId: P, type: "species", goal: 3, taxonIds: ids("Carnivora") },
  { name: "Oh Deer", description: "Observe a deer.",
    projectId: P, type: "observations", goal: 1, taxonIds: ids("Cervidae") },

  { name: "Amphibian Ambassador", description: "Observe 4 amphibians.",
    projectId: P, type: "species", goal: 4, taxonIds: ids("Amphibia") },
  { name: "Ribbit", description: "Observe 3 frogs.",
    projectId: P, type: "species", goal: 3, taxonIds: ids("Anura") },
  { name: "Sal", description: "Observe a salamander.",
    projectId: P, type: "observations", goal: 1, taxonIds: ids("Caudata") },
  { name: "Reptile Ranger", description: "Observe 2 reptiles.",
    projectId: P, type: "species", goal: 2, taxonIds: ids("Reptilia") },
  { name: "Snake!", description: "Observe a snake.",
    projectId: P, type: "observations", goal: 1, taxonIds: ids("Serpentes") },
  { name: "Turtle Power", description: "Observe a turtle.",
    projectId: P, type: "observations", goal: 1, taxonIds: ids("Testudines") },

  { name: "Snow Flea Hunter", description: "Observe a mid-winter Boreus (snow scorpionfly).",
    projectId: P, type: "observations", goal: 1, taxonIds: ids("Boreidae") },
  { name: "Crusty", description: "Observe 4 crustaceans.",
    projectId: P, type: "species", goal: 4, taxonIds: ids("Crustacea") },
  { name: "Buzz Buzz", description: "Observe 5 bees/wasps.",
    projectId: P, type: "species", goal: 5,
    taxonIds: ids("Hymenoptera"), excludeTaxonIds: ids("Formicidae") },
  { name: "Moth to a Flame", description: "Observe 2 moths.",
    projectId: P, type: "species", goal: 2,
    taxonIds: ids("Lepidoptera"), excludeTaxonIds: ids("Papilionoidea") },

  { name: "Needle Nerd", description: "Observe 6 conifers.",
    projectId: P, type: "species", goal: 6, taxonIds: ids("Pinopsida") },
  { name: "Leaf Peeper", description: "Observe 6 deciduous trees.",
    projectId: P, type: "species", goal: 6, taxonIds: deciduous },

  { name: "Death Becomes You", description: "Observe 5 dead things.",
    projectId: P, type: "observations", goal: 5, annotation: IDS._dead }
];
