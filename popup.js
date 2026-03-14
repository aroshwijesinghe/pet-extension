const toggle = document.getElementById("enabled");

chrome.storage.sync.get({ whaleEnabled: true }, ({ whaleEnabled }) => {
  toggle.checked = Boolean(whaleEnabled);
});

toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ whaleEnabled: toggle.checked });
});
