const siteTitle = "wlc BioBlitz Achievements";
const P = "wlc-f26-bioblitz";

// Deciduous trees: edit this list freely (genus names)
const deciduousGenera = [
  "Acer", "Quercus", "Betula", "Populus", "Fraxinus", "Ulmus", "Tilia", "Fagus",
  "Salix", "Carya", "Juglans", "Prunus", "Ostrya", "Carpinus", "Celtis",
  "Platanus", "Robinia", "Gleditsia", "Aesculus", "Liriodendron", "Larix",
  "Taxodium", "Sorbus", "Malus", "Amelanchier", "Nyssa", "Catalpa",
  "Gymnocladus", "Ginkgo", "Morus", "Alnus", "Crataegus"
];

const achievements = [
  // ---------- AVES ----------
  { name: "Not a Canada Goose", description: "Observe a goose that isn't Branta canadensis.",
    projectId: P, type: "observations", goal: 1,
    taxa: ["Anser", "Branta"], excludeTaxa: ["Branta canadensis"] },
  { name: "Bird Brain", description: "Observe 25 species of birds.",
    projectId: P, type: "species", goal: 25, taxonId: 3 },
  { name: "Waterfowl Watcher", description: "Observe 6 waterfowl species.",
    projectId: P, type: "species", goal: 6, taxonId: 6912 },

  // ---------- MAMMALS ----------
  { name: "Mammal Maven", description: "Observe 10 mammal species.",
    projectId: P, type: "species", goal: 10, taxa: ["Mammalia"] },
  { name: "Nut Hoarder", description: "Observe 3 squirrels.",
    projectId: P, type: "species", goal: 3, taxa: ["Sciuridae"] },
  { name: "Carnivore Club", description: "Observe 3 Carnivora.",
    projectId: P, type: "species", goal: 3, taxa: ["Carnivora"] },
  { name: "Oh Deer", description: "Observe a deer.",
    projectId: P, type: "observations", goal: 1, taxa: ["Cervidae"] },

  // ---------- HERPS ----------
  { name: "Amphibian Ambassador", description: "Observe 4 amphibians.",
    projectId: P, type: "species", goal: 4, taxa: ["Amphibia"] },
  { name: "Ribbit", description: "Observe 3 frogs.",
    projectId: P, type: "species", goal: 3, taxa: ["Anura"] },
  { name: "Sal", description: "Observe a salamander.",
    projectId: P, type: "observations", goal: 1, taxa: ["Caudata"] },
  { name: "Reptile Ranger", description: "Observe 2 reptiles.",
    projectId: P, type: "species", goal: 2, taxa: ["Reptilia"] },
  { name: "Snake!", description: "Observe a snake.",
    projectId: P, type: "observations", goal: 1, taxa: ["Serpentes"] },
  { name: "Turtle Power", description: "Observe a turtle.",
    projectId: P, type: "observations", goal: 1, taxa: ["Testudines"] },

  // ---------- INVERTEBRATES ----------
  { name: "Snow Flea Hunter", description: "Observe a mid-winter Boreus (snow scorpionfly).",
    projectId: P, type: "observations", goal: 1, taxonId: 173350 },
  { name: "Crusty", description: "Observe 4 crustaceans.",
    projectId: P, type: "species", goal: 4, taxa: ["Crustacea"] },
  { name: "Buzz Buzz", description: "Observe 5 bees/wasps.",
    projectId: P, type: "species", goal: 5,
    taxa: ["Hymenoptera"], excludeTaxa: ["Formicidae"] },
  { name: "Moth to a Flame", description: "Observe 2 moths.",
    projectId: P, type: "species", goal: 2,
    taxa: ["Lepidoptera"], excludeTaxa: ["Papilionoidea"] },

  // ---------- PLANTS ----------
  { name: "Needle Nerd", description: "Observe 6 conifers.",
    projectId: P, type: "species", goal: 6, taxa: ["Pinopsida"] },
  { name: "Leaf Peeper", description: "Observe 6 deciduous trees.",
    projectId: P, type: "species", goal: 6, taxa: deciduousGenera },

  // ---------- MISC ----------
  { name: "Death Becomes You", description: "Observe 5 dead things.",
    projectId: P, type: "observations", goal: 5,
    annotation: { term: "Alive or Dead", value: "Dead" } }
];
