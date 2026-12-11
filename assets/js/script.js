const articlePage = document.querySelector(".article-page");

if (articlePage) {
  const contents = articlePage.querySelector(".contents details");
  const compactLayout = window.matchMedia("(max-width: 790px)");
  const setContentsDefault = () => {
    contents.open = !compactLayout.matches;
  };

  setContentsDefault();
  compactLayout.addEventListener("change", setContentsDefault);

  const updateReadingProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
    articlePage.style.setProperty("--read-progress", progress);
  };

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  window.addEventListener("load", updateReadingProgress);
  updateReadingProgress();
}
