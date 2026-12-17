"use strict";

const profileData = {
  mugi: {
    description: "子猫らしく天真爛漫で活発。好奇心いっぱいの女の子です。",
    rescueHistory: "繁殖屋廃業",
    weight: "2.6kg（2026年10月28日現在）",
    rescueDate: "2026年8月16日",
    instagram: "koharunosato_",
    personality: "おっとり系",
    toilet: "シート認識もありますが、失敗もあります。",
    bedtime: "ケージ",
    aloneTime: "ケージ",
    people: "人慣れしきれていない",
    dogRelation: "攻撃性なし",
    catRelation: "攻撃性なし",
    conditions: [
      "生後8ヶ月以内に避妊手術を行い、証明書をご提出いただける方",
      "主にお世話をされる方が55歳以下で、成人2名以上のご家庭",
      "乳幼児のいらっしゃらないご家庭",
      "お留守番の時間が短いご家庭（高齢者の方とのお留守番は不可）",
      "当会指定の譲渡専用保険にご加入いただける方"
    ],
    fee: "35,000円〜",
    feeDetails: [
      ["譲渡費用", "35,000円"],
      ["避妊手術", "別途・実施時期を要確認"],
      ["譲渡専用保険", "加入条件に従う"]
    ]
  }
};

const breedLabels = {
  mixed: "雑種",
  "toy-poodle": "トイプードル",
  shiba: "柴犬",
  "border-collie": "ボーダーコリー"
};

const colorLabels = {
  white: "白系",
  brown: "茶系",
  black: "黒系",
  "white-brown": "白・茶"
};

const personalityLabels = {
  gentle: "穏やか",
  calm: "おっとり系",
  active: "活発",
  shy: "人見知り"
};

const socialLabels = {
  friendly: "人が好き",
  slow: "ゆっくり慣れます",
  shy: "人見知り"
};

const environmentLabels = {
  single: "一人暮らしの方は個別にご相談ください",
  family: "ご家族で迎えることをご検討中の方",
  "short-home": "お留守番の時間が短いご家庭"
};

function formatAge(months) {
  if (months < 12) return `${months}ヶ月`;
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return remainder ? `${years}才${remainder}ヶ月` : `${years}才`;
}

function appendTableRows(table, rows) {
  const body = document.createElement("tbody");

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    for (let index = 0; index < row.length; index += 2) {
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = row[index];
      tr.append(heading);

      if (row[index + 1] !== undefined && row[index + 1] !== "") {
        const value = document.createElement("td");
        value.textContent = row[index + 1];
        if (row.length === 2) value.colSpan = 3;
        tr.append(value);
      }
    }
    body.append(tr);
  });

  table.replaceChildren(body);
}

function addProfileTag(container, label, value) {
  const tag = document.createElement("div");
  tag.className = "ap-fact";

  const title = document.createElement("span");
  title.className = "ap-fact-label";
  title.textContent = label;

  const detail = document.createElement("strong");
  detail.className = "ap-fact-value";
  detail.textContent = value;

  tag.append(title, detail);
  container.append(tag);
}

function renderConditions(container, animal, details) {
  const intro = document.createElement("p");
  intro.className = "conditions-intro";

  if (details?.conditions) {
    intro.textContent = `${animal.name}を家族として迎えていただくにあたり、以下の条件を設けております。`;
  } else {
    intro.textContent = "この子に合った譲渡条件は、面談時にスタッフからご案内します。";
  }
  container.append(intro);

  const list = document.createElement("ul");
  const conditions = details?.conditions || [
    environmentLabels[animal.environment] || "ご家庭の状況を伺い、個別にご案内します",
    "先住犬・猫がいる場合は、相性や対面方法をご相談ください",
    "詳しい条件はスタッフとの面談時にご確認ください"
  ];
  conditions.forEach((condition) => {
    const item = document.createElement("li");
    item.textContent = condition;
    list.append(item);
  });
  container.append(list);

  const note = document.createElement("p");
  note.className = "conditions-note";
  note.textContent = details?.conditions
    ? `${animal.name}の性格や年齢、健康状態などを考慮し、安心して暮らせるご家庭かどうかを総合的に検討させていただきます。※先着順での譲渡ではありません。`
    : "譲渡条件は犬猫ごとに異なります。お迎えを検討される際に、最新の条件をご確認ください。";
  container.append(note);
}

function renderFee(container, details) {
  const rows = details?.feeDetails || [["譲渡費用", "個別にご案内します"]];
  rows.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "ap-fee-row";
    const term = document.createElement("span");
    term.textContent = label;
    const detail = document.createElement("span");
    detail.textContent = value;
    row.append(term, detail);
    container.append(row);
  });
}

function setupPhotoGallery(animal) {
  const extraPhotos = {
    azuki: "images/azuki-2.png",
    mugi: "images/mugi-2.png",
    kotaro: "images/kotaro-2.png",
    ren: "images/ren-2.png",
    pupu: "images/pupu-2.png",
    koume: "images/koume-2.png",
    lemon: "images/lemon-2.png",
    hana: "images/hana-2.png",
    teto: "images/teto-2.png",
    mii: "images/mii-2.png"
  };
  const thumbnails = document.getElementById("profileThumbnails");
  const photo = document.getElementById("profilePhoto");
  if (!thumbnails || !extraPhotos[animal.id]) return;

  const actionVersion = ["mugi", "pupu"].includes(animal.id) ? 4 : 3;
  const photos = [animal.image, extraPhotos[animal.id], `images/${animal.id}-${actionVersion}.png`];
  thumbnails.replaceChildren();
  photos.forEach((src, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ap-photo-thumb";
    button.setAttribute("aria-label", `${animal.name}の写真 ${index + 1} を表示`);
    button.setAttribute("aria-pressed", String(index === 0));
    const image = document.createElement("img");
    image.src = src;
    image.alt = "";
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      photo.src = src;
      photo.classList.toggle("is-full-body", index === 2 || (index === 1 && ["koume", "lemon", "hana", "teto", "mii"].includes(animal.id)));
      photo.alt = `${animal.name}の写真 ${index + 1}`;
      thumbnails.querySelectorAll("button").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
    thumbnails.append(button);
  });
  thumbnails.hidden = false;
}
function renderProfile(animal) {
  const details = profileData[animal.id];
  const species = animal.type === "cat" ? "猫" : "犬";
  const gender = animal.gender === "♀" ? "女の子" : "男の子";
  const age = formatAge(animal.age);
  const breed = breedLabels[animal.breed] || animal.breed;
  const color = colorLabels[animal.color] || "確認中";

  document.title = `${animal.name}のプロフィール | こはるの里`;
  document.getElementById("profileBreadcrumb").textContent = `${animal.name} プロフィール`;
  document.getElementById("profilePhoto").src = animal.image;
  document.getElementById("profilePhoto").alt = `${animal.name}の写真`;
  setupPhotoGallery(animal);
  document.getElementById("ctaPhoto").src = animal.image;
  document.getElementById("ctaPhoto").alt = `${animal.name}の写真`;

  const name = document.getElementById("profileName");
  name.textContent = animal.name;
  const genderMark = document.createElement("span");
  genderMark.className = `ap-gender${animal.gender === "♂" ? " is-male" : ""}`;
  genderMark.setAttribute("aria-label", gender);
  genderMark.textContent = animal.gender;
  name.append(genderMark);

  const summary = details?.description || {
    gentle: "穏やかな性格の子です。新しい環境にも、その子のペースで慣れていけるよう見守っています。",
    calm: "落ち着いた雰囲気の子です。ゆっくり過ごすのが好きな子です。",
    active: "好奇心いっぱいの元気な子です。毎日の様子はスタッフにおたずねください。",
    shy: "少し人見知りですが、その子のペースで人との距離を縮めています。"
  }[animal.personality] || "この子のことをもっと知りたい方は、スタッフまでお問い合わせください。";
  document.getElementById("profileDescription").textContent = summary;

  const tags = document.getElementById("profileTags");
  addProfileTag(tags, "種類", breed);
  addProfileTag(tags, "年齢", `推定 ${age}`);
  addProfileTag(tags, "毛色", color);
  addProfileTag(tags, "譲渡条件", environmentLabels[animal.environment] || "個別にご案内");

  const treatDog = document.getElementById("dogTreat");
  const treatCat = document.getElementById("catTreat");
  treatDog.hidden = false;
  treatCat.hidden = false;

  document.getElementById("basicIcon").src = animal.type === "cat" ? "images/profile-cat-head.svg" : "images/dog.png";
  appendTableRows(document.getElementById("basicTable"), [
    ["性別", `${animal.gender} ${gender}`, "保護経緯", details?.rescueHistory || "確認中"],
    ["年齢", details ? `生後${age}` : `推定 ${age}`, "体重", details?.weight || "確認中"],
    ["種類", breed, "保護日", details?.rescueDate || "確認中"],
    ["毛色", color, "Instagram", details?.instagram || "未登録"]
  ]);

  const relationLabels = { yes: "攻撃性なし", consult: "相性確認中", no: "同居は難しい" };
  appendTableRows(document.getElementById("dailyTable"), [
    ["性格", details?.personality || personalityLabels[animal.personality] || "確認中", "就寝時", details?.bedtime || "確認中"],
    ["トイレ", details?.toilet || "確認中", "犬との関係", details?.dogRelation || relationLabels[animal.residentDog] || "確認中"],
    ["留守番", details?.aloneTime || "確認中", "猫との関係", details?.catRelation || relationLabels[animal.residentCat] || "確認中"],
    ["人との関係", details?.people || socialLabels[animal.social] || "確認中"]
  ]);

  renderConditions(document.getElementById("conditionsCopy"), animal, details);
  document.getElementById("feeAmount").textContent = details?.fee || "詳細確認中";
  renderFee(document.getElementById("feeBreakdown"), details);
  document.getElementById("ctaTitle").textContent = `${animal.name}を家族に迎えませんか？`;
  document.getElementById("ctaDescription").textContent = `${animal.name}のことをもっと知りたい方、家族として迎えることをご検討中の方は、ぜひ里親募集にご応募ください。\n\n${animal.name}が安心して幸せに暮らせるおうちとの出会いをお待ちしています。`;
}

const params = new URLSearchParams(window.location.search);
const animalId = params.get("id");
const animal = (window.animalProfiles || []).find((profile) => profile.id === animalId);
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

if (animal) {
  renderProfile(animal);
} else {
  document.getElementById("profileContent").hidden = true;
  document.getElementById("profileNotFound").hidden = false;
}
