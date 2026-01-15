const startOverlay = document.getElementById("start-overlay");
const textContainer = document.getElementById("text-container");
const paragraphs = textContainer.querySelectorAll("p");
const gifContainer = document.getElementById("gif-container");
const bgm = document.getElementById("bgm");

// 用户点击后播放音乐并开始“剧情”
startOverlay.addEventListener("click", async () => {
  startOverlay.classList.add("hidden");

  try {
    await bgm.play();
  } catch (e) {
    console.warn("音乐自动播放受限，请手动互动");
  }

  textContainer.classList.remove("hidden");

  // 依次显示每一行文字
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    await showLine(p);
  }

  // 播完后显示GIF
  textContainer.classList.add("hidden");
  gifContainer.classList.remove("hidden");
});

// 单行文字动画
function showLine(p) {
  return new Promise((resolve) => {
    p.style.transition = "opacity 0.8s ease, transform 0.5s ease";
    p.style.opacity = 1;
    p.style.transform = "translateX(0)";
    setTimeout(() => {
      p.style.opacity = 0.3;
    }, 1200);
    setTimeout(resolve, 1800);
  });
}