// Prevent duplicate iframes
if (!document.getElementById("focus-game-frame")) {
  const iframe = document.createElement("iframe");
  iframe.id = "focus-game-frame";
  iframe.src = chrome.runtime.getURL("game/game.html");
  iframe.style.position = "fixed";
  iframe.style.bottom = "20px";
  iframe.style.right = "20px";
  iframe.style.width = "300px";
  iframe.style.height = "200px";
  iframe.style.border = "2px solid #333";
  iframe.style.zIndex = "999999";
  iframe.style.borderRadius = "8px";
  document.body.appendChild(iframe);
  console.log("Content script injected.");
}
