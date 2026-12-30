// pnpm cards: looks up every passcode used in src/content/yugioh and writes the German card data to
// src/data/cards.json and the card images (English, there is no German source) to src/assets/yugioh.
// Both are committed, so building the site needs no network.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";

const DECKS = new URL("../src/content/yugioh/", import.meta.url);
const IMAGES = new URL("../src/assets/yugioh/", import.meta.url);
const OUT = new URL("../src/data/cards.json", import.meta.url);

// Knows the passcodes, types and numbers of every card, but its German texts have gaps.
const CARDS_API = "https://db.ygoprodeck.com/api/v7/cardinfo.php";
// Konami's official card texts in every language, by Konami's own card number.
const TEXTS_API = "https://db.ygoresources.com/data/card/";

const TYPES = {
  Aqua: "Aqua", Beast: "Ungeheuer", "Beast-Warrior": "Ungeheuer-Krieger", "Creator God": "Schöpfergott", "Creator-God": "Schöpfergott",
  Cyberse: "Cyberse", Dinosaur: "Dinosaurier", "Divine-Beast": "Göttliches Ungeheuer", Dragon: "Drache", Fairy: "Fee", Fiend: "Unterweltler",
  Fish: "Fisch", Illusion: "Illusion", Insect: "Insekt", Machine: "Maschine", Plant: "Pflanze", Psychic: "Psi", Pyro: "Pyro",
  Reptile: "Reptil", Rock: "Fels", "Sea Serpent": "Seeschlange", Spellcaster: "Hexer", Thunder: "Donner", Warrior: "Krieger",
  "Winged Beast": "Geflügeltes Ungeheuer", Wyrm: "Wyrm", Zombie: "Zombie",
  Normal: "Normal", Effect: "Effekt", Tuner: "Empfänger", Flip: "Flipp", Toon: "Toon", Spirit: "Spirit", Union: "Union", Gemini: "Zwilling",
  Ritual: "Ritual", Fusion: "Fusion", Synchro: "Synchro", Xyz: "Xyz", Link: "Link", Pendulum: "Pendel",
};
const PROPERTIES = {
  Normal: "Normal", "Quick-Play": "Schnell", Continuous: "Permanent", Field: "Spielfeld", Equip: "Ausrüstung", Ritual: "Ritual", Counter: "Konter",
};
const ATTRIBUTES = { LIGHT: "LICHT", DARK: "FINSTERNIS", EARTH: "ERDE", WATER: "WASSER", FIRE: "FEUER", WIND: "WIND", DIVINE: "GÖTTLICH" };

function translate(table, term, card) {
  if (!table[term]) throw new Error(`No German word for "${term}" (${card.name}). Add it in scripts/fetch-cards.mjs.`);
  return table[term];
}

const points = (value) => (value < 0 ? "?" : value);

function monster(card) {
  const frame = card.frameType.replace("_pendulum", "");
  const rank =
    frame === "link" ? `Link-${card.linkval}` : frame === "xyz" ? `Rang ${card.level}` : `Stufe ${card.level}`;
  const facts = [
    card.typeline.map((term) => translate(TYPES, term, card)).join("/"),
    translate(ATTRIBUTES, card.attribute, card),
    rank,
    card.scale != null && `Pendelbereich ${card.scale}`,
    `ATK ${points(card.atk)}`,
    frame !== "link" && `DEF ${points(card.def)}`,
  ];
  const label = translate(TYPES, frame === "xyz" ? "Xyz" : frame[0].toUpperCase() + frame.slice(1), card);
  return { group: "monster", label, facts: facts.filter(Boolean).join(" · ") };
}

function spellOrTrap(card) {
  const label = translate(PROPERTIES, card.race, card);
  const prefix = { Normal: "Normale ", Continuous: "Permanente ", Equip: "Ausrüstungs" }[card.race] ?? label;
  const noun = card.frameType === "spell" ? "Zauberkarte" : "Fallenkarte";
  return { group: card.frameType, label, facts: prefix + (prefix.endsWith(" ") ? noun : noun.toLowerCase()) };
}

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${new URL(url).host} answered ${response.status}`);
  return response.json();
}

async function german(card) {
  const number = card.misc_info?.[0]?.konami_id;
  const text = number && (await getJson(`${TEXTS_API}${number}`)).cardData.de;
  if (!text?.name || !text.effectText) return;
  return {
    name: text.name,
    text: text.pendulumEffectText ? `Pendeleffekt: ${text.pendulumEffectText}\n\n${text.effectText}` : text.effectText,
  };
}

const ids = new Set();
for (const file of (await readdir(DECKS)).filter((name) => name.endsWith(".mdx"))) {
  const frontmatter = (await readFile(new URL(file, DECKS), "utf8")).split(/^---$/m)[1] ?? "";
  for (const [, id] of frontmatter.matchAll(/^\s+(\d+)\s*$/gm)) ids.add(Number(id));
}

const cards = {};
const imageUrls = new Map();
const problems = [];
const sorted = [...ids].sort((a, b) => a - b);
for (let i = 0; i < sorted.length; i += 50) {
  const batch = sorted.slice(i, i + 50);
  // Unknown passcodes are left out of the answer; if all are unknown, the API answers with an error.
  const { data } = await getJson(`${CARDS_API}?id=${batch.join(",")}&misc=yes`);
  const found = new Map(data.map((card) => [card.id, card]));
  for (const id of batch) {
    const card = found.get(id);
    const translation = card && (await german(card));
    if (!card) problems.push(`${id}: unknown passcode`);
    else if (!translation) problems.push(`${id}: no German version of "${card.name}"`);
    else {
      const kind = ["spell", "trap"].includes(card.frameType) ? spellOrTrap(card) : monster(card);
      imageUrls.set(`${id}.jpg`, (card.card_images.find((image) => image.id === id) ?? card.card_images[0]).image_url_small);
      cards[id] = { name: translation.name, ...kind, text: translation.text };
    }
  }
}

if (problems.length) {
  console.error(`Nothing written:\n${problems.join("\n")}`);
  process.exit(1);
}

// Download new images, remove those no deck uses any more.
await mkdir(IMAGES, { recursive: true });
const saved = new Set((await readdir(IMAGES)).filter((name) => name.endsWith(".jpg")));
for (const [name, url] of imageUrls) {
  if (saved.has(name)) continue;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Image ${url} answered ${response.status}`);
  await writeFile(new URL(name, IMAGES), Buffer.from(await response.arrayBuffer()));
}
for (const name of saved) if (!imageUrls.has(name)) await rm(new URL(name, IMAGES));

await writeFile(OUT, `${JSON.stringify(cards, null, 2)}\n`);
console.log(`${ids.size} cards written to src/data/cards.json`);
