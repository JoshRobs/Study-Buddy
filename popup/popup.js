document.getElementById("loginBtn").addEventListener("click", () => {
  // In real app: redirect to website OAuth flow
  chrome.runtime.sendMessage({ type: "login", token: "demo-token" }, (res) => {
    console.log("Login sent");
  });
  document.getElementById("status").textContent = "Logged in ✅";
});

// Ask background for state
chrome.runtime.sendMessage({ type: "getState" }, (state) => {
  document.getElementById("status").textContent = state.loggedIn
    ? "Logged in ✅"
    : "Not logged in";
});
