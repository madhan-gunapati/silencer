function isSpotify(tab) {
  return tab.url && tab.url.includes("open.spotify.com");
}

function isYouTubeMusic(tab) {
  return tab.url && tab.url.includes("music.youtube.com");
}

// --- Ad detection ---

function isSpotifyAd(title) {
  return title && title.toLowerCase().includes("advertisement");
}

function isYouTubeAd(title) {
  if (!title) return false;

  const t = title.toLowerCase();

  return (
    
    
   
    t === "youtube music"
  );
}

// --- Main listener ---

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.title) return;

  const title = changeInfo.title;

  if (isSpotify(tab)) {
    if (isSpotifyAd(title)) {
      chrome.tabs.update(tabId, { muted: true });
      console.log("Spotify Ad → Muted");
    } else {
      chrome.tabs.update(tabId, { muted: false });
      console.log("Spotify Music → Unmuted");
    }
  }

//   if (isYouTubeMusic(tab)) {
//     if (isYouTubeAd(title)) {
//       chrome.tabs.update(tabId, { muted: true });
//       console.log("YouTube Ad → Muted");
//     } else {
//       chrome.tabs.update(tabId, { muted: false });
//       console.log("YouTube Music → Unmuted");
//     }
//   }
});
