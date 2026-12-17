(() => {
  const selectors = [
    ".stats-card",
    ".adoption-item",
    ".support-item",
    ".about-content",
    ".about-intro-content",
    ".about-information",
    ".about-gallery",
    ".about-volunteer-content",
    ".contact-title",
    ".form-section",
    ".privacy-title",
    ".privacy-content > h2",
    ".privacy-contact",
    ".faq-heading",
    ".faq-category",
    ".ap-overview",
    ".ap-info",
    ".ap-conditions",
    ".ap-fees",
    ".ap-cta"
  ].join(",");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, { rootMargin: "0px 0px -24px 0px", threshold: 0 });

  function reveal(element) {
    observer.unobserve(element);
    element.classList.remove("motion-pending");
    element.classList.add("motion-visible");
  }

  function watch(element, index = 0) {
    if (element.dataset.motionWatched || element.closest("[hidden]")) return;
    element.dataset.motionWatched = "true";
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    element.style.setProperty("--motion-delay", `${Math.min(index % 4, 3) * 65}ms`);
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.classList.add("motion-enter");
      return;
    }
    if (rect.bottom <= 0) return;
    element.classList.add("motion-pending");
    observer.observe(element);
  }

  document.querySelectorAll(selectors).forEach((element, index) => watch(element, index));

  // 絞り込みで作り直されたカードにも適用
  const list = document.querySelector(".adoption-list, #animalList, #adoptionList");
  if (list) {
    const mutations = new MutationObserver((records) => {
      let index = 0;
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(".adoption-item")) watch(node, index++);
        node.querySelectorAll(".adoption-item").forEach((card) => watch(card, index++));
      }));
    });
    mutations.observe(list, { childList: true, subtree: true });
  }

  document.addEventListener("animationend", (event) => {
    if (event.animationName === "site-motion-enter") {
      event.target.classList.remove("motion-enter");
    }
  });
  document.addEventListener("focusin", (event) => {
    let element = event.target;
    while (element instanceof Element) {
      if (element.classList.contains("motion-pending")) reveal(element);
      element = element.parentElement;
    }
  });

  reduced.addEventListener("change", () => {
    if (!reduced.matches) return;
    document.querySelectorAll(".motion-pending").forEach(reveal);
    document.querySelectorAll(".motion-enter").forEach((element) => element.classList.remove("motion-enter"));
    observer.disconnect();
  });
})();
