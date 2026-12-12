const CAPSULE_COLOR_CLASSES = [
  "cap-color-pink",
  "cap-color-blue",
  "cap-color-purple",
  "cap-color-yellow",
  "cap-color-mint"
];
function setupGacha() {
  const machine = document.getElementById("gacha-machine");
  // ガチャ画面以外では何もしない
  if (!machine) return;
  // 同じ画面でイベントが重複登録されるのを防ぐ
  if (machine.dataset.initialized === "true") return;
  machine.dataset.initialized = "true";
  const prompts = JSON.parse(machine.dataset.prompts || "[]");
  const dome = document.getElementById("gacha-dome");
  const capsules = machine.querySelectorAll(".capsule");
  const handle = document.getElementById("gacha-handle");
  const droppedCapsule = document.getElementById("gacha-dropped");
  const revealWrap = document.getElementById("gacha-reveal-wrap");
  const travelCapsule = document.getElementById("gacha-travel-capsule");
  const cloudSm = document.getElementById("gacha-cloud-sm");
  const cloudMd = document.getElementById("gacha-cloud-md");
  const resultBox = document.getElementById("gacha-result");
  const spinButton = document.getElementById("gacha-spin");
  const againButton = document.getElementById("gacha-again");
  const promptText = document.getElementById("gacha-prompt-text");
  const statusText = document.getElementById("gacha-status");
  // 必要なHTML要素があるか確認
  if (
    !handle ||
    !spinButton ||
    !againButton ||
    !promptText ||
    !statusText ||
    !droppedCapsule
  ) {
    console.error("ガチャに必要なHTML要素が見つかりません");
    return;
  }
  let isSpinning = false;
  let previousPrompt = null;
  let previousCapsuleColor = null;
  const wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds));
  // お題をランダムに選ぶ
  function choosePrompt() {
    if (prompts.length === 0) {
      return "お題が登録されていません";
    }
    if (prompts.length === 1) {
      previousPrompt = prompts[0];
      return prompts[0];
    }
    let selectedPrompt;
    do {
      selectedPrompt = prompts[
        Math.floor(Math.random() * prompts.length)
      ];
    } while (selectedPrompt === previousPrompt);
    previousPrompt = selectedPrompt;
    return selectedPrompt;
  }
  // カプセルの色をランダムに変更
  function applyRandomCapsuleColor() {
    const targets = [travelCapsule, droppedCapsule].filter(Boolean);
    if (targets.length === 0) return;
    targets.forEach((el) =>
      el.classList.remove(...CAPSULE_COLOR_CLASSES)
    );
    const candidates = CAPSULE_COLOR_CLASSES.filter(
      (colorClass) => colorClass !== previousCapsuleColor
    );
    const pool = candidates.length > 0
      ? candidates
      : CAPSULE_COLOR_CLASSES;
    const selectedColor =
      pool[Math.floor(Math.random() * pool.length)];
    previousCapsuleColor = selectedColor;
    targets.forEach((el) => el.classList.add(selectedColor));
  }
  // ドーム内のカプセルを動かす
  function startCapsulesMix() {
    capsules.forEach((cap, index) => {
      cap.classList.remove("is-mixing");
      void cap.offsetWidth;
      cap.style.animationDelay =
        `${(index % 4) * 0.05}s`;
      cap.classList.add("is-mixing");
    });
    if (dome) {
      dome.classList.add("is-mixing");
    }
  }
  // カプセルの動きを止める
  function stopCapsulesMix() {
    capsules.forEach((cap) => {
      cap.classList.remove("is-mixing");
      cap.style.animationDelay = "";
    });
    if (dome) {
      dome.classList.remove("is-mixing");
    }
  }
  // カプセルの状態をリセット
  function resetCapsuleStates() {
    if (droppedCapsule) {
      droppedCapsule.classList.remove(
        "is-dropping",
        "is-opening",
        "is-hidden"
      );
    }
    if (travelCapsule) {
      travelCapsule.classList.remove(
        "is-traveling",
        "is-opened"
      );
    }
    if (cloudSm) {
      cloudSm.classList.remove("is-visible");
    }
    if (cloudMd) {
      cloudMd.classList.remove("is-visible");
    }
    if (revealWrap) {
      revealWrap.classList.remove("is-active");
    }
    if (resultBox) {
      resultBox.classList.remove("is-popped");
    }
  }
  // ガチャを回す
  async function spinGacha() {
    if (isSpinning) return;
    if (prompts.length === 0) {
      promptText.textContent = "お題が登録されていません";
      return;
    }
    isSpinning = true;
    spinButton.disabled = true;
    againButton.hidden = true;
    promptText.textContent = "ガチャを回しているよ…！";
    statusText.textContent = "何が出るかな？";
    resetCapsuleStates();
    applyRandomCapsuleColor();
    // 1. ハンドルを回す
    handle.classList.remove("is-turning");
    void handle.offsetWidth;
    handle.classList.add("is-turning");
    await wait(500);
    // 2. ドーム内のカプセルを動かす
    startCapsulesMix();
    await wait(1350);
    stopCapsulesMix();
    // 3. 取り出し口からカプセルが出てくる
    droppedCapsule.classList.add("is-dropping");
    await wait(1440);
    // 4. カプセルが右下へ移動する
    droppedCapsule.classList.add("is-hidden");
    if (revealWrap && travelCapsule) {
      revealWrap.classList.add("is-active");
      void travelCapsule.offsetWidth;
      travelCapsule.classList.add("is-traveling");
    }
    await wait(1440);
    // 5. カプセルが開く
    if (travelCapsule) {
      travelCapsule.classList.add("is-opened");
    }
    await wait(650);
    // 6. 小さい雲が現れる
    if (cloudSm) {
      cloudSm.classList.add("is-visible");
    }
    await wait(320);
    // 7. 大きい雲が現れる
    if (cloudMd) {
      cloudMd.classList.add("is-visible");
    }
    await wait(360);
    // 8. お題を表示する
    const selectedPrompt = choosePrompt();
    promptText.textContent = selectedPrompt;
    statusText.textContent = "今日のお題が決まったよ！";
    if (resultBox) {
      resultBox.classList.remove("is-popped");
      void resultBox.offsetWidth;
      resultBox.classList.add("is-popped");
    }
    againButton.hidden = false;
    spinButton.disabled = false;
    isSpinning = false;
  }
  // ガチャを回すボタン
  spinButton.addEventListener("click", spinGacha);
  // ハンドルをクリックしても回せる
  handle.addEventListener("click", spinGacha);
  // もう一回回すボタン
  againButton.addEventListener("click", () => {
    if (isSpinning) return;
    promptText.textContent = "ハンドルを回してね！";
    statusText.textContent = "次のお題に挑戦しよう！";
    resetCapsuleStates();
    againButton.hidden = true;
  });
}
// Turbo画面遷移と通常読み込みに対応
document.addEventListener("turbo:load", setupGacha);
document.addEventListener("DOMContentLoaded", setupGacha);