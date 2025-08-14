document.addEventListener("DOMContentLoaded", () => {
  const heroImage = document.getElementById("hero-image");
  const thumbnailOverlay = document.querySelector(".thumbnail-overlay");
  const extensions = [".webp", ".jpg", ".png"];
  const maxThumbnails = 15;

  const INITIAL_HIDE_DELAY_MS = 3000; // configurable
  const MOUSEOUT_HIDE_DELAY_MS = 500; // configurable

  let hideTimeout;
  let baseImagePath = heroImage.getAttribute("data-image") || heroImage.getAttribute("src").replace(/\.[^/.]+$/, "");
  console.log('baseImagepath:', baseImagePath)
  let firstThumbLoaded = false;

  function showOverlay() {
    clearTimeout(hideTimeout);
    thumbnailOverlay.style.opacity = "1";
    thumbnailOverlay.style.pointerEvents = "auto";
    thumbnailOverlay.style.transform = "translateY(0)";
  }

  function hideOverlayAfter(delay) {
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      thumbnailOverlay.style.opacity = "0";
      thumbnailOverlay.style.pointerEvents = "none";
      thumbnailOverlay.style.transform = "translateY(10px)";
    }, delay);
  }

  // ✅ Show overlay initially
  showOverlay();
  hideOverlayAfter(INITIAL_HIDE_DELAY_MS);

  // ✅ Keep overlay visible while inside overlay
  thumbnailOverlay.addEventListener("mouseenter", showOverlay);
  thumbnailOverlay.addEventListener("mouseleave", () => hideOverlayAfter(MOUSEOUT_HIDE_DELAY_MS));

  // ✅ Show overlay any time mouse is over bottom 80px
  heroImage.addEventListener("mousemove", (e) => {
    const rect = heroImage.getBoundingClientRect();
    const offsetY = e.clientY - rect.top;
    if (offsetY >= rect.height - 80) {
      showOverlay();
    }
  });

  // ✅ Hide overlay after leaving hero image
  heroImage.addEventListener("mouseleave", () => {
    hideOverlayAfter(MOUSEOUT_HIDE_DELAY_MS);
  });

  function tryLoadThumbnail(index) {
    if (index > maxThumbnails) return;
    let extIndex = 0;

    function tryExtension() {
      if (extIndex >= extensions.length) return;
      const testSrc = `${baseImagePath}-${index}${extensions[extIndex]}`;
      const img = new Image();

      img.onload = () => {
        const thumbImg = document.createElement("img");
        thumbImg.classList.add("thumbnail");
        thumbImg.src = testSrc;
        thumbnailOverlay.appendChild(thumbImg);

        if (!firstThumbLoaded) {
          heroImage.src = testSrc;
          thumbImg.classList.add("active");
          firstThumbLoaded = true;
        }

        thumbImg.addEventListener("click", () => {
          if (heroImage.src === thumbImg.src) return;

          // Remove .active from all thumbnails
          document.querySelectorAll('.thumbnail').forEach(img => img.classList.remove('active'));
          
          // Add .active to the clicked thumbnail
          thumbImg.classList.add('active');

          heroImage.classList.add("fade-out");

          setTimeout(() => {
            heroImage.src = thumbImg.src;

            heroImage.onload = () => {
              heroImage.classList.remove("fade-out");
            };
          }, 200);
        });

        tryLoadThumbnail(index + 1);
      };

      img.onerror = () => {
        extIndex++;
        tryExtension();
      };

      img.src = testSrc;
    }

    tryExtension();
  }

  tryLoadThumbnail(1);

  let startX = 0;
  let endX = 0;

  heroImage.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  heroImage.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    const deltaX = endX - startX;

    if (Math.abs(deltaX) > 50) { // swipe threshold in px
      if (deltaX > 0) {
        goToPrevious();
      } else {
        goToNext();
      }
    }
  });

  function goToNext() {
    const thumbs = document.querySelectorAll('.thumbnail');
    const current = document.querySelector('.thumbnail.active');
    let index = Array.from(thumbs).indexOf(current);
    index = (index + 1) % thumbs.length; // wrap around
    thumbs[index].click();
  }

  function goToPrevious() {
    const thumbs = document.querySelectorAll('.thumbnail');
    const current = document.querySelector('.thumbnail.active');
    let index = Array.from(thumbs).indexOf(current);
    index = (index - 1 + thumbs.length) % thumbs.length;
    thumbs[index].click();
  }

let hideOverlayTimeout;
const overlay = document.querySelector('.thumbnail-overlay');

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    goToPrevious();
    showOverlayTemporarily();
  } else if (e.key === 'ArrowRight') {
    goToNext();
    showOverlayTemporarily();
  }
});

function showOverlayTemporarily() {
  overlay.style.opacity = '1';
  overlay.style.pointerEvents = 'auto';

  // clear any existing hide timer
  if (hideOverlayTimeout) clearTimeout(hideOverlayTimeout);

  // set new hide timer
  hideOverlayTimeout = setTimeout(() => {
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
  }, 1500); // 1.5 seconds
}

  

});
