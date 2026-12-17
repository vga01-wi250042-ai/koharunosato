"use strict";

// 画像は既存の images/ フォルダから読み込みます。
// 共有いただいた images/ 内の写真を使っています。
const animals = [
  { id: "kotaro", name: "こたろう", type: "dog", size: "medium", breed: "mixed", color: "white", age: 12, gender: "♂", personality: "active", environment: "family", image: "images/kotaro.png" },
  { id: "azuki", name: "あずき", type: "dog", size: "medium", breed: "mixed", color: "black", age: 108, gender: "♀", personality: "gentle", environment: "family", image: "images/azuki.png" },
  { id: "mugi", name: "むぎ", type: "cat", size: "small", breed: "mixed", color: "white-brown", age: 2, gender: "♀", personality: "calm", environment: "short-home", image: "images/mugi.png" },
  { id: "ren", name: "れん", type: "dog", size: "medium", breed: "mixed", color: "white-brown", age: 120, gender: "♂", personality: "gentle", environment: "family", image: "images/ren.png" },
  { id: "pupu", name: "ぷぷ", type: "dog", size: "small", breed: "toy-poodle", color: "brown", age: 60, gender: "♀", personality: "active", environment: "family", image: "images/pupu.png" },
  { id: "koume", name: "こうめ", type: "dog", size: "small", breed: "shiba", color: "brown", age: 5, gender: "♀", personality: "shy", environment: "family", image: "images/koume.png" },
  { id: "lemon", name: "れもん", type: "cat", size: "small", breed: "mixed", color: "brown", age: 3, gender: "♂", personality: "active", environment: "family", image: "images/lemon.png" },
  { id: "hana", name: "はな", type: "cat", size: "small", breed: "mixed", color: "black", age: 96, gender: "♀", personality: "gentle", environment: "single", image: "images/hana.png" },
  { id: "teto", name: "てと", type: "cat", size: "small", breed: "mixed", color: "white", age: 3, gender: "♂", personality: "shy", environment: "family", image: "images/teto.png" },
  { id: "mii", name: "みい", type: "cat", size: "small", breed: "mixed", color: "brown", age: 72, gender: "♀", personality: "gentle", environment: "single", image: "images/mii.png" },
  { id: "gonta", name: "ごんた", type: "dog", size: "large", breed: "mixed", color: "brown", age: 120, gender: "♂", personality: "active", environment: "family", image: "images/gonta.png" },
  { id: "kiki", name: "キキ", type: "cat", size: "small", breed: "mixed", color: "black", age: 3, gender: "♂", personality: "shy", environment: "family", image: "images/kiki.png" },
  { id: "goro", name: "ごろう", type: "dog", size: "medium", breed: "border-collie", color: "black", age: 48, gender: "♂", personality: "gentle", environment: "family", image: "images/goro.png" },
  { id: "chibi", name: "ちび", type: "dog", size: "medium", breed: "mixed", color: "white-brown", age: 36, gender: "♀", personality: "shy", environment: "single", image: "images/chibi.png" },
  { id: "momo", name: "もも", type: "dog", size: "small", breed: "mixed", color: "white", age: 3, gender: "♀", personality: "gentle", environment: "family", image: "images/momo.png" },
  { id: "kuro", name: "くろ", type: "dog", size: "medium", breed: "mixed", color: "black", age: 60, gender: "♂", personality: "shy", environment: "family", image: "images/kuro.png" },
  { id: "haru", name: "はる", type: "dog", size: "medium", breed: "mixed", color: "white-brown", age: 8, gender: "♂", personality: "active", environment: "family", image: "images/haru.png" },
  { id: "sumi", name: "すみ", type: "cat", size: "small", breed: "mixed", color: "black", age: 6, gender: "♀", personality: "shy", environment: "single", image: "images/sumi.png" },
  { id: "maki", name: "まき", type: "cat", size: "small", breed: "mixed", color: "brown", age: 24, gender: "♀", personality: "gentle", environment: "family", image: "images/maki.png" },
  { id: "suzu", name: "すず", type: "cat", size: "small", breed: "mixed", color: "brown", age: 2, gender: "♀", personality: "active", environment: "family", image: "images/suzu.png" },
  { id: "tama", name: "たま", type: "cat", size: "small", breed: "mixed", color: "brown", age: 36, gender: "♂", personality: "gentle", environment: "family", image: "images/tama.png" },
  { id: "nana", name: "なな", type: "cat", size: "small", breed: "mixed", color: "black", age: 48, gender: "♀", personality: "shy", environment: "single", image: "images/nana.png" }
];

const extraTraits = {
  kotaro: { coatLength: "medium", social: "friendly" }, azuki: { coatLength: "short", social: "friendly" },
  mugi: { catPattern: "tabby-white", coatLength: "short", social: "slow", residentDog: "yes", residentCat: "yes" }, ren: { coatLength: "short", social: "friendly" },
  pupu: { coatLength: "medium", social: "friendly" }, koume: { coatLength: "short", social: "shy" },
  lemon: { catPattern: "orange-tabby-white", coatLength: "short", social: "friendly" }, hana: { catPattern: "black-white", coatLength: "short", social: "friendly" },
  teto: { catPattern: "tabby-white", coatLength: "short", social: "shy" }, mii: { catPattern: "calico", coatLength: "medium", social: "friendly" },
  gonta: { coatLength: "short", social: "friendly" }, kiki: { catPattern: "black", coatLength: "short", social: "shy" },
  goro: { coatLength: "short", social: "friendly" }, chibi: { coatLength: "medium", social: "shy" },
  momo: { coatLength: "medium", social: "friendly" }, kuro: { coatLength: "short", social: "shy" },
  haru: { coatLength: "medium", social: "friendly" }, sumi: { catPattern: "black", coatLength: "short", social: "shy" },
  maki: { catPattern: "calico", coatLength: "long", social: "friendly" }, suzu: { catPattern: "tabby", coatLength: "short", social: "slow" },
  tama: { catPattern: "orange-tabby-white", coatLength: "short", social: "friendly" }, nana: { catPattern: "tortoiseshell", coatLength: "short", social: "shy" }
};
animals.forEach((animal) => Object.assign(animal, { residentDog: "consult", residentCat: "consult" }, extraTraits[animal.id]));
window.animalProfiles = animals;
const list = document.getElementById("adoptionList");
const noResults = document.getElementById("noResults");
const resultCount = document.getElementById("resultCount");
const clearFilters = document.getElementById("clearFilters");
const ageMinSlider = document.getElementById("ageMinSlider");
const ageMaxSlider = document.getElementById("ageMaxSlider");
const ageMinBubble = document.getElementById("ageMinBubble");
const ageMaxBubble = document.getElementById("ageMaxBubble");
const ageRangeFill = document.getElementById("ageRangeFill");
const ageAny = document.getElementById("ageAny");
const filterIds = ["type", "size", "breed", "color", "personality", "environment", "gender", "coatLength", "social", "residentDog", "residentCat", "catPattern"];

function updateCatPatternVisibility() {
  const isCatSelected = document.getElementById("type").value === "cat";
  const catPatternFilter = document.getElementById("catPatternFilter");
  const catPattern = document.getElementById("catPattern");
  catPatternFilter.hidden = !isCatSelected;
  if (isCatSelected) {
    document.querySelector(".filter-more").open = true;
  } else {
    catPattern.value = "";
  }
  renderAnimals();
}
function formatAge(months) {
  if (months < 12) return `${months}ヶ月`;
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return remainder ? `${years}歳${remainder}ヶ月` : `${years}歳`;
}

function formatProfileAge(months) {
  if (months < 12) return `${months}か月`;
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return remainder ? `${years}才${remainder}か月` : `${years}才`;
}

function makeCard(animal) {
  const article = document.createElement("article");
  article.className = "adoption-item";

  const image = document.createElement("img");
  image.className = "animal-image";
  image.src = animal.image;
  image.alt = `${animal.name}の写真`;
  image.loading = "lazy";
  image.onerror = () => { image.hidden = true; };

  const card = document.createElement("div");
  card.className = "adoption-card";
  const label = document.createElement("span");
  label.className = "adoption-label";
  label.textContent = "里親募集中";
  const name = document.createElement("h3");
  name.textContent = animal.name;
  const detail = document.createElement("p");
  detail.className = "animal-detail";
  const breedLabels = { mixed: "雑種", "toy-poodle": "トイプードル", shiba: "柴犬", "border-collie": "ボーダーコリー" };
  const breedName = breedLabels[animal.breed] || animal.breed;
  detail.textContent = `${animal.type === "cat" ? "猫" : "犬"}・${breedName} ｜ 推定 ${formatProfileAge(animal.age)} ｜ ${animal.gender}`;
  const link = document.createElement("a");
  link.className = "adoption-button";
  link.href = `animal.html?id=${encodeURIComponent(animal.id)}`;
  link.textContent = "この子を見る →";

  card.append(label, name, detail, link);
  article.append(image, card);
  return article;
}

function renderAnimals() {
  const filtered = animals.filter((animal) => {
    const matchesSelects = filterIds.every((id) => {
      const value = document.getElementById(id).value;
      if (!value) return true;
      if (id === "breed" && value === "purebred") return animal.breed !== "mixed";
      return animal[id] === value;
    });
    const minAge = Number(ageMinSlider.value);
    const maxAge = Number(ageMaxSlider.value);
    const matchesAge = ageAny.checked || (animal.age >= minAge && animal.age <= maxAge);
    return matchesSelects && matchesAge;
  });

  list.replaceChildren(...filtered.map(makeCard));
  noResults.hidden = filtered.length > 0;
  resultCount.textContent = `${filtered.length}匹が見つかりました`;
}

function updateAge(changedSlider) {
  let minAge = Number(ageMinSlider.value);
  let maxAge = Number(ageMaxSlider.value);

  if (minAge > maxAge) {
    if (changedSlider === ageMinSlider) {
      ageMaxSlider.value = String(minAge);
      maxAge = minAge;
    } else {
      ageMinSlider.value = String(maxAge);
      minAge = maxAge;
    }
  }

  ageMinSlider.disabled = ageAny.checked;
  ageMaxSlider.disabled = ageAny.checked;
  ageMinBubble.value = formatAge(minAge);
  ageMaxBubble.value = formatAge(maxAge);

  const range = Number(ageMinSlider.max) - Number(ageMinSlider.min);
  const minPercent = ((minAge - Number(ageMinSlider.min)) / range) * 100;
  const maxPercent = ((maxAge - Number(ageMaxSlider.min)) / range) * 100;
  const sliderWidth = ageMinSlider.parentElement.clientWidth;
  const usableWidth = Math.max(0, sliderWidth - 18);
  const minX = 9 + usableWidth * minPercent / 100;
  const maxX = 9 + usableWidth * maxPercent / 100;
  ageMinBubble.style.left = `${minX}px`;
  ageMaxBubble.style.left = `${maxX}px`;
  const closeHandles = maxPercent - minPercent < 15;
  ageMinBubble.classList.toggle("is-edge-start", minPercent < 8 && !closeHandles);
  ageMinBubble.classList.toggle("is-edge-end", minPercent > 92 || closeHandles);
  ageMaxBubble.classList.toggle("is-edge-start", maxPercent < 8 || closeHandles);
  ageMaxBubble.classList.toggle("is-edge-end", maxPercent > 92 && !closeHandles);
  ageRangeFill.style.left = `${minPercent}%`;
  ageRangeFill.style.width = `${maxPercent - minPercent}%`;
  renderAnimals();
}

if (list) {
  filterIds.filter((id) => id !== "type").forEach((id) => document.getElementById(id).addEventListener("change", renderAnimals));
  ageMinSlider.addEventListener("input", () => updateAge(ageMinSlider));
  ageMaxSlider.addEventListener("input", () => updateAge(ageMaxSlider));
  document.getElementById("type").addEventListener("change", updateCatPatternVisibility);
  ageAny.addEventListener("change", updateAge);
  clearFilters.addEventListener("click", () => {
    filterIds.forEach((id) => { document.getElementById(id).value = ""; });
    ageAny.checked = false;
    ageMinSlider.value = ageMinSlider.min;
    ageMaxSlider.value = ageMaxSlider.max;
    updateCatPatternVisibility();
    updateAge();
  });
  const menuButton = document.querySelector(".menu-toggle");
  const headerNav = document.getElementById("headerNav");
  if (menuButton && headerNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
      headerNav.classList.toggle("is-open", !isOpen);
    });
  }

  updateCatPatternVisibility();
  updateAge();
}
