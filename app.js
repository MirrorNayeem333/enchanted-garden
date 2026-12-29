/**
 * Optimized Application Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gardenCanvas');
    const garden = new GardenEngine(canvas);

    // DOM Controls
    const wishModalBtn = document.getElementById('wishModalBtn');
    const wishModalOverlay = document.getElementById('wishModalOverlay');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const audioToggleBtn = document.getElementById('audioToggleBtn');
    const bgmToggleBtn = document.getElementById('bgmToggleBtn');
    const bgmPlayerCard = document.getElementById('bgmPlayerCard');
    const bgmCloseBtn = document.getElementById('bgmCloseBtn');
    const autoBloomBtn = document.getElementById('autoBloomBtn');
    const bouquetBtn = document.getElementById('bouquetBtn');
    const clearBtn = document.getElementById('clearBtn');
    const zenBtn = document.getElementById('zenBtn');
    const zenExitPill = document.getElementById('zenExitPill');
    const snapshotBtn = document.getElementById('snapshotBtn');

    // Wishing card elements inside Modal
    const wishingTitle = document.getElementById('wishingTitle');
    const wishingQuote = document.getElementById('wishingQuote');
    const wishChips = document.querySelectorAll('.wish-chip');
    const customWishToggle = document.getElementById('customWishToggle');
    const customInputBox = document.getElementById('customInputBox');
    const customTitleInput = document.getElementById('customTitleInput');
    const customMsgInput = document.getElementById('customMsgInput');
    const applyCustomBtn = document.getElementById('applyCustomBtn');

    // Dropdowns
    const themeDropdownContainer = document.getElementById('themeDropdownContainer');
    const themeBtn = document.getElementById('themeBtn');
    const themeOptions = document.querySelectorAll('[data-theme]');

    const speciesDropdownContainer = document.getElementById('speciesDropdownContainer');
    const speciesBtn = document.getElementById('speciesBtn');
    const speciesOptions = document.querySelectorAll('[data-species]');

    const toastNotice = document.getElementById('toastNotice');

    let currentSelectedSpecies = null; // null = random

    // Preset Wishes
    const WISH_PRESETS = [
        {
            title: 'You Are Beautiful 🌸',
            quote: '“In a world full of wonders, your kind soul and genuine smile are the rarest, most radiant bloom.”'
        },
        {
            title: 'Thank You For Being You 💖',
            quote: '“Thank you for bringing gentle warmth, comfort, and unconditional light into my world.”'
        },
        {
            title: 'Thank You For Blooming 🌿',
            quote: '“Even through storms and quiet winters, you found the courage to bloom into something extraordinary.”'
        },
        {
            title: 'Bloom & Shine Bright ✨',
            quote: '“May every petal of your journey unfold with peace, happiness, and timeless grace.”'
        }
    ];

    let toastTimer = null;
    function showToast(message, duration = 2500) {
        if (!toastNotice) return;
        if (toastTimer) clearTimeout(toastTimer);
        toastNotice.textContent = message;
        toastNotice.classList.add('show');
        toastTimer = setTimeout(() => {
            toastNotice.classList.remove('show');
            toastTimer = null;
        }, duration);
    }

    function setWish(title, quote) {
        wishingTitle.style.opacity = '0';
        wishingQuote.style.opacity = '0';
        setTimeout(() => {
            wishingTitle.textContent = title;
            wishingQuote.textContent = quote;
            wishingTitle.style.opacity = '1';
            wishingQuote.style.opacity = '1';
        }, 150);
    }

    // Modal open / close
    wishModalBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        wishModalOverlay.classList.add('open');
    });

    modalCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        wishModalOverlay.classList.remove('open');
    });

    wishModalOverlay.addEventListener('click', (e) => {
        if (e.target === wishModalOverlay) {
            wishModalOverlay.classList.remove('open');
        }
    });

    // Preset wish selector
    wishChips.forEach((chip, index) => {
        chip.addEventListener('click', (e) => {
            e.stopPropagation();
            wishChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const preset = WISH_PRESETS[index];
            if (preset) {
                setWish(preset.title, preset.quote);
            }
        });
    });

    // Custom Wish Form
    customWishToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        customInputBox.classList.toggle('open');
        if (customInputBox.classList.contains('open')) {
            customTitleInput.focus();
        }
    });

    applyCustomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const customTitle = customTitleInput.value.trim() || 'You Are Beautiful 🌸';
        const customQuote = customMsgInput.value.trim() || 'Thank you for being such a wonderful part of this world.';

        wishChips.forEach(c => c.classList.remove('active'));
        setWish(customTitle, `“${customQuote.replace(/^["“]|["”]$/g, '')}”`);
        customInputBox.classList.remove('open');
        showToast('Greeting wish updated! 💌');
    });

    // Click Ripple
    function createClickRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'plant-ripple';
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    // Canvas click to plant flower
    canvas.addEventListener('pointerdown', (e) => {
        if (e.target !== canvas) return;
        if (window.bloomAudio && window.bloomAudio.isEnabled && window.bloomAudio.ctx && window.bloomAudio.ctx.state === 'suspended') {
            window.bloomAudio.ctx.resume();
        }
        createClickRipple(e.clientX, e.clientY);
        garden.plantFlower(e.clientX, e.clientY, currentSelectedSpecies);
    });

    // Audio Toggle (Procedural Chimes)
    audioToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const enabled = window.bloomAudio.toggle();
        audioToggleBtn.classList.toggle('active', enabled);
        audioToggleBtn.querySelector('.btn-label').textContent = enabled ? 'Chimes: On' : 'Chimes: Off';
        showToast(enabled ? 'Garden chimes enabled 🎵' : 'Chimes muted 🔇');
    });

    // Background Music Controller (Official YouTube IFrame API)
    const BGM_VIDEO_ID = 'OB20UcgcuuI';
    let ytPlayer = null;
    let ytApiLoading = false;
    let bgmPlaying = false;
    let bgmPlayRequested = false;

    function updateBgmUi(playing) {
        bgmPlaying = playing;
        bgmToggleBtn.classList.toggle('active', playing);
        bgmToggleBtn.querySelector('.btn-label').textContent = playing ? 'BGM: On' : 'BGM: Off';
    }

    function loadYouTubeBgm() {
        if (ytPlayer || ytApiLoading) return;
        ytApiLoading = true;

        window.onYouTubeIframeAPIReady = () => {
            ytPlayer = new YT.Player('ytBgmPlayer', {
                videoId: BGM_VIDEO_ID,
                playerVars: {
                    autoplay: bgmPlayRequested ? 1 : 0,
                    loop: 1,
                    playlist: BGM_VIDEO_ID,
                    controls: 1,
                    rel: 0,
                    modestbranding: 1,
                    playsinline: 1
                },
                events: {
                    onReady: (ev) => {
                        ev.target.setVolume(45);
                        if (bgmPlayRequested) {
                            ev.target.playVideo();
                            updateBgmUi(true);
                        }
                    },
                    onStateChange: (ev) => {
                        if (ev.data === YT.PlayerState.PLAYING) {
                            updateBgmUi(true);
                        } else if (ev.data === YT.PlayerState.PAUSED) {
                            updateBgmUi(false);
                        } else if (ev.data === YT.PlayerState.ENDED) {
                            ev.target.playVideo();
                        }
                    },
                    onError: () => {
                        updateBgmUi(false);
                        showToast('This video cannot be embedded (blocked by owner). Try another track.', 4000);
                    }
                }
            });
        };

        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
    }

    bgmToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!ytPlayer) {
            bgmPlayRequested = true;
            bgmPlayerCard.classList.add('open');
            bgmPlayerCard.setAttribute('aria-hidden', 'false');
            loadYouTubeBgm();
            showToast('Loading background music... 🎵');
            return;
        }

        if (bgmPlaying) {
            ytPlayer.pauseVideo();
            updateBgmUi(false);
            showToast('Background music paused');
        } else {
            bgmPlayerCard.classList.add('open');
            bgmPlayerCard.setAttribute('aria-hidden', 'false');
            ytPlayer.playVideo();
            updateBgmUi(true);
            showToast('Background music playing 🎵');
        }
    });

    bgmCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        bgmPlayerCard.classList.remove('open');
        bgmPlayerCard.setAttribute('aria-hidden', 'true');
    });

    // Auto-bloom Toggle
    autoBloomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        garden.autoBloomActive = !garden.autoBloomActive;
        autoBloomBtn.classList.toggle('active', garden.autoBloomActive);
        autoBloomBtn.querySelector('.btn-label').textContent = garden.autoBloomActive ? 'Auto: Active' : 'Auto: Paused';
        showToast(garden.autoBloomActive ? 'Auto-bloom resumed 🌸' : 'Auto-bloom paused. Tap anywhere to plant! 🌱');
    });

    // Bouquet Button - Fills the whole screen with an all-species bouquet
    bouquetBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        garden.plantBouquet();
        showToast('Filling the entire screen with a blooming meadow bouquet... 💐✨', 3500);
    });

    // Clear Garden Button
    clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        garden.clearGarden();
        showToast('Garden cleared 🍃');
    });

    // Zen Mode
    zenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.add('zen-mode');
        showToast('Zen Mode enabled. Click bottom-right to restore.', 3000);
    });

    zenExitPill.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.remove('zen-mode');
    });

    // Escape Key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.body.classList.remove('zen-mode');
            wishModalOverlay.classList.remove('open');
            themeDropdownContainer.classList.remove('open');
            speciesDropdownContainer.classList.remove('open');
        }
    });

    // Theme Atmosphere Dropdown
    themeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        speciesDropdownContainer.classList.remove('open');
        themeDropdownContainer.classList.toggle('open');
    });

    themeOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const theme = opt.getAttribute('data-theme');
            themeOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            garden.setTheme(theme);
            themeDropdownContainer.classList.remove('open');
            showToast(`Atmosphere: ${opt.textContent.trim()} 🌌`);
        });
    });

    // Species Dropdown
    speciesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeDropdownContainer.classList.remove('open');
        speciesDropdownContainer.classList.toggle('open');
    });

    speciesOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const spec = opt.getAttribute('data-species');
            speciesOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            currentSelectedSpecies = (spec === 'all') ? null : spec;
            speciesBtn.querySelector('.btn-label').textContent = opt.getAttribute('data-short') || opt.textContent.trim();
            speciesDropdownContainer.classList.remove('open');
            showToast(`Next flora: ${opt.textContent.trim()} 🌺`);
        });
    });

    document.addEventListener('click', () => {
        themeDropdownContainer.classList.remove('open');
        speciesDropdownContainer.classList.remove('open');
    });

    window.addEventListener('resize', () => {
        garden.handleResize();
    });

    window.addEventListener('orientationchange', () => {
        setTimeout(() => garden.handleResize(), 200);
    });

    // Snapshot Downloader
    snapshotBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        exportGreetingCard(garden, wishingTitle.textContent, wishingQuote.textContent);
    });

    function exportGreetingCard(gardenInst, titleText, quoteText) {
        showToast('Saving greeting card... 📸');

        const exp = document.createElement('canvas');
        const w = 1200;
        const h = 800;
        exp.width = w;
        exp.height = h;
        const ctx = exp.getContext('2d');

        // Cover-fit canvas draw so card is never squished on mobile or ultrawide screens
        const src = gardenInst.canvas;
        const srcRatio = src.width / src.height;
        const dstRatio = w / h;
        let sx = 0, sy = 0, sw = src.width, sh = src.height;
        if (srcRatio > dstRatio) {
            sw = src.height * dstRatio;
            sx = (src.width - sw) / 2;
        } else {
            sh = src.width / dstRatio;
            sy = (src.height - sh) / 2;
        }
        ctx.drawImage(src, sx, sy, sw, sh, 0, 0, w, h);

        // Soft decorative double frame
        ctx.strokeStyle = 'rgba(255, 215, 130, 0.72)';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.strokeStyle = 'rgba(255, 182, 193, 0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        // Helper for word-wrapping long wishes
        function wrapText(text, maxWidth, font) {
            ctx.font = font;
            const words = text.split(' ');
            const lines = [];
            let line = '';
            for (const word of words) {
                const test = line ? `${line} ${word}` : word;
                if (ctx.measureText(test).width > maxWidth && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = test;
                }
            }
            if (line) lines.push(line);
            return lines;
        }

        const boxW = 860;
        const boxX = (w - boxW) / 2;
        const boxY = 64;
        const quoteFont = 'italic 26px "Cormorant Garamond", Georgia, serif';
        const wrappedLines = wrapText(quoteText, boxW - 100, quoteFont);
        const lineHeight = 36;
        const boxH = Math.max(178, 128 + wrappedLines.length * lineHeight);

        // Top banner card
        ctx.fillStyle = 'rgba(16, 10, 26, 0.78)';
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(boxX, boxY, boxW, boxH, 20);
        } else {
            ctx.rect(boxX, boxY, boxW, boxH);
        }
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 182, 193, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255, 215, 130, 0.85)';
        ctx.font = '18px Georgia, serif';
        ctx.fillText('✦  ❀  ✦', w / 2, boxY + 34);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 40px "Playfair Display", Georgia, serif';
        ctx.fillText(titleText, w / 2, boxY + 84);

        ctx.fillStyle = '#ffd1dc';
        ctx.font = quoteFont;
        wrappedLines.forEach((ln, idx) => {
            ctx.fillText(ln, w / 2, boxY + 128 + idx * lineHeight);
        });

        const link = document.createElement('a');
        link.download = `enchanted-garden-card-${Date.now()}.png`;
        link.href = exp.toDataURL('image/png');
        link.click();
    }

    // Initial garden launch: regular, peaceful natural bloom as before
    setTimeout(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        garden.plantFlower(w * 0.22, h * 0.64);
        setTimeout(() => garden.plantFlower(w * 0.78, h * 0.60), 600);
        setTimeout(() => garden.plantFlower(w * 0.42, h * 0.56), 1200);
        setTimeout(() => garden.plantFlower(w * 0.60, h * 0.62), 1800);
    }, 400);
});
