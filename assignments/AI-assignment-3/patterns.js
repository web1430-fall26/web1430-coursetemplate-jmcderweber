"use strict";

function initAccordion() {
  const accordion = document.querySelector(".accordion");
  if (!accordion) return;

  const triggers = Array.from(accordion.querySelectorAll(".accordion-trigger"));

  accordion.addEventListener("click", (event) => {
    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger || !accordion.contains(trigger)) return;

    const isOpen = trigger.getAttribute("aria-expanded") === "true";

    triggers.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      document.getElementById(item.getAttribute("aria-controls")).classList.add("hidden");
    });

    if (!isOpen) {
      trigger.setAttribute("aria-expanded", "true");
      document.getElementById(trigger.getAttribute("aria-controls")).classList.remove("hidden");
    }
  });

  accordion.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger) return;

    event.preventDefault();
    const currentIndex = triggers.indexOf(trigger);
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (currentIndex + direction + triggers.length) % triggers.length;
    triggers[nextIndex].focus();
  });
}

function initTabs() {
  const tabList = document.querySelector('[role="tablist"]');
  if (!tabList) return;

  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

  function activateTab(selectedTab) {
    tabs.forEach((tab) => {
      const selected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).classList.toggle("hidden", !selected);
    });
  }

  tabList.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab && tabList.contains(tab)) activateTab(tab);
  });

  tabList.addEventListener("keydown", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;

    const currentIndex = tabs.indexOf(tab);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    activateTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
}

function initFilter() {
  const filterDemo = document.querySelector(".filter-demo");
  if (!filterDemo) return;

  const input = filterDemo.querySelector("#filter-input");
  const count = filterDemo.querySelector("#filter-count");
  const items = Array.from(filterDemo.querySelectorAll(".filter-item"));
  const emptyState = filterDemo.querySelector(".empty-state");
  let timerId;

  function applyFilter() {
    const query = input.value.trim().toLowerCase();
    let visibleCount = 0;

    items.forEach((item) => {
      const matches = item.dataset.search.toLowerCase().includes(query);
      item.classList.toggle("hidden", !matches);
      if (matches) visibleCount += 1;
    });

    count.textContent = `Showing ${visibleCount} of ${items.length} items`;
    emptyState.classList.toggle("hidden", visibleCount !== 0);
  }

  filterDemo.addEventListener("input", (event) => {
    if (event.target !== input) return;
    window.clearTimeout(timerId);
    timerId = window.setTimeout(applyFilter, 150);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAccordion();
  initTabs();
  initFilter();
});
