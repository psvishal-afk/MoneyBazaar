const sanataniVideos = [
  "assets/sanatani_v_video.mp4",
  "assets/nonchalant_video.mp4"
];

const sanataniExploreLinks = [
  {
    url: "https://vsofficial.vercel.app/live-demos.html",
    tagline: "Build your Ecommerce Business now",
    domain: "vsofficial.vercel.app/live-demos.html",
    icon: "🚀"
  },
  {
    url: "https://vsofficial.vercel.app/numerology.html",
    tagline: "Know the Language of God • Build your Destiny",
    domain: "vsofficial.vercel.app/numerology.html",
    icon: "🔮"
  },
  {
    url: "https://vsofficial.vercel.app/genxmall.html",
    tagline: "Shop the Trends",
    domain: "vsofficial.vercel.app/genxmall.html",
    icon: "🛍️"
  },
  {
    url: "https://vsofficial.vercel.app/bookstore.html",
    tagline: "Awaken Your Mind — Books That Transform Life & Soul",
    domain: "vsofficial.vercel.app/bookstore.html",
    icon: "📚"
  },
  {
    url: "https://vsofficial.vercel.app/top-brands.html",
    tagline: "Outbid & Claim Your Spot in the Top 10",
    domain: "vsofficial.vercel.app/top-brands.html",
    icon: "🏆"
  }
];

let lastVideoIndex = -1;

function playRandomFastSanataniVideo() {
  const videoEl = document.getElementById("sanataniShowcaseVideo");
  if (!videoEl) return;

  let nextIdx = Math.floor(Math.random() * sanataniVideos.length);
  if (sanataniVideos.length > 1 && nextIdx === lastVideoIndex) {
    nextIdx = (nextIdx + 1) % sanataniVideos.length;
  }
  lastVideoIndex = nextIdx;

  videoEl.src = sanataniVideos[nextIdx];
  videoEl.playbackRate = 1.85; // Fast-paced playback
  videoEl.defaultPlaybackRate = 1.85;
  videoEl.muted = true;
  videoEl.load();
  const playPromise = videoEl.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      videoEl.playbackRate = 1.85;
    }).catch(() => {});
  }
}

function openSanataniDrawer() {
  const drawer = document.getElementById("sanataniDrawer");
  if (!drawer) return;
  const wasClosed = !drawer.classList.contains("open");
  drawer.classList.add("open");
  if (wasClosed) {
    playRandomFastSanataniVideo();
  }
}

function closeSanataniDrawer() {
  const drawer = document.getElementById("sanataniDrawer");
  const videoEl = document.getElementById("sanataniShowcaseVideo");
  if (drawer) drawer.classList.remove("open");
  if (videoEl) videoEl.pause();
}

function mountSanataniLeftDock() {
  const host = document.getElementById("sharedWidgets");
  if (!host) return;

  const dock = document.createElement("div");
  dock.className = "sanatani-slider-dock";
  dock.id = "sanataniSliderDock";

  dock.innerHTML = `
    <aside class="sanatani-drawer" id="sanataniDrawer">
      <!-- Both Logos on Top with "Explore More" In-Between -->
      <div class="sanatani-brand-bar">
        <img src="assets/sanatani_v_logo.png" alt="SANATANI V Logo" />
        <div class="sanatani-explore-label">
          <span class="sanatani-explore-sub">SANATANI V</span>
          Explore More
        </div>
        <img src="assets/nonchalant_logo.png" alt="NonChalant Logo" />
      </div>

      <!-- Fast-Paced Random Video Player -->
      <div class="sanatani-video-box">
        <video id="sanataniShowcaseVideo" muted loop playsinline preload="metadata"></video>
        <span class="sanatani-speed-pill" onclick="playRandomFastSanataniVideo()" style="cursor:pointer;" title="Switch Video">⚡ 1.85x • Switch Clip</span>
      </div>

      <!-- 5 Ecosystem Links -->
      <div class="sanatani-links-list">
        ${sanataniExploreLinks.map(item => `
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="sanatani-link-card">
            <div>
              <strong>${item.icon} ${item.tagline}</strong>
              <small>${item.domain}</small>
            </div>
            <span style="font-weight:800;">↗</span>
          </a>
        `).join("")}
      </div>
    </aside>

    <button class="sanatani-toggle-tab" onclick="openSanataniDrawer()" title="Hover or click to explore SANATANI V">
      ✨ SANATANI V
    </button>
  `;

  host.appendChild(dock);

  // Open on mouse hover and play random fast-paced video; close when mouse leaves
  dock.addEventListener("mouseenter", openSanataniDrawer);
  dock.addEventListener("mouseleave", closeSanataniDrawer);
}

function mountBottomDeveloperCredit() {
  const footers = document.querySelectorAll("footer");
  footers.forEach(footer => {
    if (footer.querySelector(".dev-credit-strip")) return;
    const creditDiv = document.createElement("div");
    creditDiv.className = "dev-credit-strip";
    creditDiv.innerHTML = `
      <img src="assets/sanatani_v_logo.png" alt="SANATANI V Logo" />
      <div class="dev-credit-center">
        <span>Developed &amp; Maintained By <strong>SANATANI V • NonChalant</strong></span>
        <a href="https://vsofficial.vercel.app/index.html" target="_blank" rel="noopener noreferrer">
          https://vsofficial.vercel.app/index.html
        </a>
      </div>
      <img src="assets/nonchalant_logo.png" alt="NonChalant Logo" />
    `;
    footer.appendChild(creditDiv);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  mountSanataniLeftDock();
  mountBottomDeveloperCredit();
});
