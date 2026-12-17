
// FAQの質問ボタンを取得
const faqButtons = document.querySelectorAll(".faq-question");

// それぞれの質問にクリックイベントを設定
faqButtons.forEach(button => {

  button.addEventListener("click", () => {

    // 質問カードを取得
    const item = button.closest(".faq-item");

    // 現在開いているか確認
    const isOpen = item.classList.contains("is-open");

    // 開閉を切り替える
    item.classList.toggle("is-open");

    // ＋と－を切り替える
    const icon = button.querySelector(".faq-icon");

    icon.textContent = isOpen ? "＋" : "−";

    // 開閉状態を更新
    button.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

  });

});
