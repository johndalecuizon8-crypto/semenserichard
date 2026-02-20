document.addEventListener("DOMContentLoaded", () => {
  const profile = document.querySelector(".profile");
  profile.style.opacity = "0";
  profile.style.transform = "translateY(18px)";
  setTimeout(() => {
    profile.style.transition = "all 480ms cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    profile.style.opacity = "1";
    profile.style.transform = "translateY(0)";
  }, 80);

  const rows = document.querySelectorAll(".row");
  rows.forEach((row, i) => {
    row.style.opacity = "0";
    row.style.transform = "translateX(-12px)";
    setTimeout(() => {
      row.style.transition = "all 380ms ease";
      row.style.opacity = "1";
      row.style.transform = "translateX(0)";
    }, 300 + i * 80);
  });
});
