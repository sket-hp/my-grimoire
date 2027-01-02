/*
  이 파일에서 가장 먼저 수정할 부분은 CONFIG입니다.
  passwordA / passwordB를 원하는 암호로 바꾸고,
  각 페이지의 제목과 설명, 캐릭터 정보를 수정하세요.
*/

const CONFIG = {
  passwordA: "코니티오",
  passwordB: "쿠리오스",

  archives: {
    A: {
      title: "킬튼가의 ⏹⏹⏹",
      description: "그늘이 알고싶던 그림자술사",
      unlockLine: "…첫 번째 봉인이 풀렸군. 이 기록은 네게 공개하겠다.",
      name: "코니티오 루크렌",
      intro: "이곳에 캐릭터의 인상이나 핵심 설정을 간단하게 적어주세요.",
      rightTitle: "기본 프로필",
      details: [
        ["이름", "이름 입력"],
        ["나이", "나이 입력"],
        ["소속", "소속 입력"],
        ["성격", ""]
      ],
      pages: [
        {
          leftKicker: "I · IDENTITY",
          name: "코니티오 루크렌",
          intro: "캐릭터 소개",
          portrait: "images/conitio.png",
          rightKicker: "II · RECORD",
          rightTitle: "기본 프로필",
          details: [["이름", "코니티오 루크렌"], ["나이", "27세"], ["소속", "소속 입력"], ["성격", "#차분한, #진중한, #책벌레"]]
        },
        {
          leftKicker: "III · APPEARANCE",
          name: "비밀설정",
          intro: "외모, 복장, 말투, 습관 등 눈에 띄는 특징을 적어주세요.",
          rightKicker: "IV · PERSONALITY",
          rightTitle: "",
          details: [["키워드", "차분함 · 신중함"], ["좋아하는 것", "입력"], ["싫어하는 것", "입력"], ["특이사항", "입력"]]
        }
      ]
    },
    B: {
      title: "지식의 악마 '쿠리오스'",
      description: "봉인된 이면의 기록.",
      unlockLine: "…그 이름을 알고 있다니. 너에게 감춰진 장을 보여주지.",
      name: "캐릭터 B",
      intro: "이곳에는 공개되지 않았던 비밀 설정을 적어주세요.",
      portrait: "images/kurios.png",
      rightTitle: "기밀 프로필",
      details: [
  ["과거", "어린 시절부터 마법에 남다른 재능을 보였다. 그러나 어느 날 발생한 사건을 계기로 자신의 능력을 숨기기 시작했다. 이후 그는 사람들과 거리를 두며 홀로 연구에 몰두했다."],

  ["진실", "그가 지금까지 보여준 모습은 모두 의도적으로 만들어진 것이다. 사실 과거의 사건에는 그가 직접적으로 관여한 비밀이 숨겨져 있다. 하지만 그 사실을 알고 있는 사람은 극히 드물다."],

  ["목적", "그가 진정으로 원하는 것은 단순한 명예나 권력이 아니다. 오래전 잃어버린 무언가를 되찾기 위해 지금까지 모든 행동을 계획해 왔다."],

  ["비밀", "그의 과거에 관한 기록 중 일부는 의도적으로 삭제되어 있다. 현재 남아 있는 자료만으로는 당시의 진상을 온전히 파악하기 어렵다."]
],
      pages: [
        {
          leftKicker: "I · CLASSIFIED",
          name: "숨겨진 기록",
          intro: "이곳에는 공개되지 않았던 비밀 설정을 적어주세요.",
          portrait: "images/kurios.png",
          rightKicker: "II · THE TRUTH",
          rightTitle: "기밀 프로필",
          details: [["진실", "세상의 지혜를 통달한 지식의 악마. 지혜를 빌려주는 대신, 대가로 계약자의 정신과 육신을 잠식하며 지배하려한다고 알려져 있으나 "], ["과거", "과거의 사건"], ["비밀", "아직 밝혀지지 않은 사실"]]
        },
        {
          leftKicker: "III · FRAGMENTS",
          name: "기억의 파편",
          intro: "과거의 사건이나 인물의 내면을 조금 더 자세하게 적어주세요.",
          portrait: "images/kurios_secret.png",
          rightKicker: "IV · SEALED",
          rightTitle: "봉인된 정보",
          details: [["관계", "숨겨진 관계"], ["사건", "중요한 사건"], ["진상", "진상 입력"], ["비고", "추가 설정"]]
        }
      ]
    }
  },

  wrongLine: "…이름이 틀렸다. 이 책은 아직 너를 허락하지 않는군."
};

const book = document.getElementById("book");
const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const dialogueText = document.getElementById("dialogueText");
const continueButton = document.getElementById("continueButton");
const accessPanel = document.getElementById("accessPanel");
const library = document.getElementById("library");

let selectedArchive = null;
let currentPage = 0;
let typingTimer = null;

function typeText(text, onComplete) {
  clearInterval(typingTimer);
  dialogueText.textContent = "";
  continueButton.hidden = true;

  let index = 0;
  typingTimer = setInterval(() => {
    dialogueText.textContent += text[index];
    index += 1;

    if (index >= text.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      if (onComplete) onComplete();
    }
  }, 48);
}

function checkPassword() {
  if (book.classList.contains("unlocking") || book.classList.contains("opened")) return;

  const entered = passwordInput.value.trim();
  if (entered === CONFIG.passwordA) {
    selectedArchive = CONFIG.archives.A;
  } else if (entered === CONFIG.passwordB) {
    selectedArchive = CONFIG.archives.B;
  } else {
    typeText(CONFIG.wrongLine);
    passwordInput.select();
    return;
  }

  unlockButton.disabled = true;
  passwordInput.disabled = true;
  book.classList.add("unlocking");

  window.setTimeout(() => {
    book.classList.remove("unlocking");
    book.classList.add("opened");
    typeText(selectedArchive.unlockLine, () => {
      continueButton.hidden = false;
    });
  }, 1250);
}

function showPage(index) {
  const pages = selectedArchive.pages;
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  const page = pages[currentPage];

  document.getElementById("leftKicker").textContent = page.leftKicker;
  document.getElementById("characterName").textContent = page.name;
  document.getElementById("characterIntro").textContent = page.intro;
  // 페이지별 초상화 표시
const portraitArea = document.getElementById("portraitArea");
const characterPortrait = document.getElementById("characterPortrait");

if (page.portrait) {
  characterPortrait.src = page.portrait;
  portraitArea.hidden = false;
} else {
  characterPortrait.removeAttribute("src");
  portraitArea.hidden = true;
}
  document.getElementById("rightKicker").textContent = page.rightKicker;
  document.getElementById("rightTitle").textContent = page.rightTitle;

  const details = document.getElementById("characterDetails");
  details.replaceChildren();
  page.details.forEach(([label, value]) => {
    const p = document.createElement("p");
const b = document.createElement("b");
const span = document.createElement("span");

p.className = "detail-item";
b.textContent = label;
span.textContent = value;

p.append(b, span);
details.appendChild(p);
  });

  document.getElementById("pageIndicator").textContent =
    String(currentPage * 2 + 1).padStart(2, "0") + " — " +
    String(currentPage * 2 + 2).padStart(2, "0");
  document.getElementById("prevPage").disabled = currentPage === 0;
  document.getElementById("nextPage").disabled = currentPage === pages.length - 1;
}

function openArchive() {
  document.getElementById("archiveTitle").textContent = selectedArchive.title;
  document.getElementById("archiveDescription").textContent = selectedArchive.description;
  showPage(0);
  accessPanel.classList.add("hidden");
  document.getElementById("bookStage").classList.add("hidden");
  document.getElementById("intro").classList.add("hidden");
  dialogueText.textContent = "";
  continueButton.hidden = true;
  library.classList.remove("hidden");
}

function relockBook() {
  library.classList.add("hidden");
  accessPanel.classList.remove("hidden");
  document.getElementById("bookStage").classList.remove("hidden");
  document.getElementById("intro").classList.remove("hidden");
  book.classList.remove("opened", "unlocking");
  passwordInput.value = "";
  passwordInput.disabled = false;
  unlockButton.disabled = false;
  selectedArchive = null;
  typeText("...다음 열람자를 기다리지.");
}

unlockButton.addEventListener("click", checkPassword);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkPassword();
});
continueButton.addEventListener("click", openArchive);
document.getElementById("prevPage").addEventListener("click", () => showPage(currentPage - 1));
document.getElementById("nextPage").addEventListener("click", () => showPage(currentPage + 1));
document.getElementById("relockButton").addEventListener("click", relockBook);

typeText("이 책을 열람하려면 올바른 이름을 입력해라.");
