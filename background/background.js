console.log("Background service worker loaded.");

// Example state
let gameState = {
  score: 0,
  loggedIn: false,
  token: null,
};

// Handle messages from popup or content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "getState") {
    sendResponse(gameState);
  }

  if (message.type === "updateScore") {
    gameState.score += message.amount;
    console.log("Score updated:", gameState.score);
  }

  if (message.type === "login") {
    gameState.loggedIn = true;
    gameState.token = message.token;
    console.log("Logged in with token:", gameState.token);
  }
});
