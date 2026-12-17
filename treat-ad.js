(() => {
  const skipAfter = 15;
  const dialog = document.createElement("dialog");
  dialog.className = "treat-ad-dialog";
  dialog.setAttribute("aria-labelledby", "treat-ad-title");
  dialog.innerHTML = `
    <div class="treat-ad-header">
      <h2 id="treat-ad-title">広告</h2>
      <button type="button" class="treat-ad-close" aria-label="広告画面を閉じる">×</button>
    </div>
    <div class="treat-ad-player">
      <video class="treat-ad-video" playsinline preload="metadata"></video>
      <div class="treat-ad-controls">
        <div class="treat-ad-track" role="progressbar" aria-label="広告の再生状況" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="treat-ad-progress"></div>
        </div>
        <p class="treat-ad-countdown" aria-live="polite"></p>
        <div class="treat-ad-actions">
          <button type="button" class="treat-ad-pause">一時停止</button>
          <button type="button" class="treat-ad-mute">消音</button>
          <button type="button" class="treat-ad-skip" hidden>スキップ</button>
        </div>
        <div class="treat-ad-error" hidden>
          <p>動画を再生できませんでした。</p>
          <button type="button" class="treat-ad-retry">再試行</button>
        </div>
      </div>
    </div>
    <div class="treat-ad-finish" hidden>
      <span class="treat-ad-heart" aria-hidden="true">♥</span>
      <h2 id="treat-ad-thanks">おやつの応援ありがとうございます！</h2>
      <p>犬猫たちを応援してくれてありがとう。</p>
      <button type="button" class="treat-ad-done">広告画面を閉じる</button>
    </div>`;
  document.body.append(dialog);

  const video = dialog.querySelector("video");
  const player = dialog.querySelector(".treat-ad-player");
  const finish = dialog.querySelector(".treat-ad-finish");
  const close = dialog.querySelector(".treat-ad-close");
  const done = dialog.querySelector(".treat-ad-done");
  const skip = dialog.querySelector(".treat-ad-skip");
  const pause = dialog.querySelector(".treat-ad-pause");
  const mute = dialog.querySelector(".treat-ad-mute");
  const track = dialog.querySelector(".treat-ad-track");
  const progress = dialog.querySelector(".treat-ad-progress");
  const countdown = dialog.querySelector(".treat-ad-countdown");
  const error = dialog.querySelector(".treat-ad-error");
  const retry = dialog.querySelector(".treat-ad-retry");
  let trigger = null;
  let completed = false;

  function update() {
    const time = video.currentTime || 0;
    const percent = Number.isFinite(video.duration) && video.duration > 0
      ? Math.min(100, time / video.duration * 100) : 0;
    progress.style.width = `${percent}%`;
    track.setAttribute("aria-valuenow", String(Math.floor(percent)));
    const canSkip = time >= skipAfter;
    skip.hidden = !canSkip;
    const message = canSkip ? "スキップできます" : `あと ${Math.ceil(skipAfter - time)} 秒でスキップできます`;
    if (countdown.textContent !== message) countdown.textContent = message;
    pause.textContent = video.paused ? "再生" : "一時停止";
    mute.textContent = video.muted ? "音を出す" : "消音";
  }

  function complete() {
    if (completed) return;
    completed = true;
    video.pause();
    player.hidden = true;
    finish.hidden = false;
    close.hidden = true;
    dialog.setAttribute("aria-labelledby", "treat-ad-thanks");
    done.focus();
  }

  function play() {
    const attempt = video.play();
    if (attempt) attempt.catch(() => {
      if (dialog.open && !completed) {
        pause.textContent = "再生";
        update();
      }
    });
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-treat-ad]");
    if (!button || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.showModal !== "function") return;
    event.preventDefault();
    trigger = button;
    completed = false;
    player.hidden = false;
    finish.hidden = true;
    close.hidden = false;
    error.hidden = true;
    dialog.setAttribute("aria-labelledby", "treat-ad-title");
    dialog.showModal();
    video.src = "images/cm.mp4";
    video.muted = false;
    update();
    close.focus();
    play();
  });

  video.addEventListener("timeupdate", update);
  video.addEventListener("loadedmetadata", update);
  video.addEventListener("play", update);
  video.addEventListener("pause", update);
  video.addEventListener("volumechange", update);
  video.addEventListener("ended", complete);
  video.addEventListener("error", () => {
    if (dialog.open && !completed) error.hidden = false;
  });
  pause.addEventListener("click", () => video.paused ? play() : video.pause());
  mute.addEventListener("click", () => { video.muted = !video.muted; });
  skip.addEventListener("click", () => {
    if (video.currentTime >= skipAfter) complete();
  });
  retry.addEventListener("click", () => {
    error.hidden = true;
    video.load();
    play();
  });
  close.addEventListener("click", () => dialog.close());
  done.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    if (trigger) trigger.focus();
  });
})();
