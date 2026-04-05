// js/booking.js — Booking tab switching logic

const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active from all
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.remove("active"));

    // Activate clicked tab
    tab.classList.add("active");
    const targetId = "tab-" + tab.dataset.tab;
    document.getElementById(targetId).classList.add("active");
  });
});
