const items = [...document.querySelectorAll('#tiles li')];
const links = items.map((li) => li.querySelector('a'));
const captionBox = document.querySelector('.caption');
const captionTitle = document.getElementById('caption-title');
const captionDesc = document.getElementById('caption-desc');
const counter = document.getElementById('counter');

let current = 0;

// Where a tile sits relative to the selected one (NXE-style stack to the right).
function placeFor(offset) {
    if (offset === 0) {
        return { transform: 'translate3d(0, 0, 0)', opacity: 1, z: 10 };
    }
    if (offset > 0) {
        const step = offset - 1;
        return {
            transform: `translate3d(calc(var(--tile-w) * ${0.78 + step * 0.42}), 0, ${-260 - step * 180}px) rotateY(-12deg)`,
            opacity: offset > 3 ? 0 : 1 - step * 0.22,
            z: 10 - offset,
        };
    }
    return {
        transform: `translate3d(calc(var(--tile-w) * ${-0.9 + (offset + 1) * 0.3}), 0, -160px) rotateY(18deg)`,
        opacity: 0,
        z: 0,
    };
}

function render(focus) {
    items.forEach((li, i) => {
        const place = placeFor(i - current);
        li.style.transform = place.transform;
        li.style.opacity = place.opacity;
        li.style.zIndex = place.z;
        li.style.pointerEvents = place.opacity > 0 ? '' : 'none';
        li.classList.toggle('is-active', i === current);
        links[i].tabIndex = i === current ? 0 : -1;
        if (i === current) links[i].setAttribute('aria-current', 'true');
        else links[i].removeAttribute('aria-current');
    });
    counter.textContent = `${current + 1} of ${items.length}`;
    if (focus) links[current].focus({ preventScroll: true });
}

function updateCaption() {
    const link = links[current];
    captionBox.classList.add('is-swapping');
    setTimeout(() => {
        captionTitle.textContent = link.dataset.title;
        captionDesc.textContent = link.dataset.desc;
        captionBox.classList.remove('is-swapping');
    }, 160);
}

function select(index, focus = true) {
    const next = Math.max(0, Math.min(items.length - 1, index));
    if (next === current) return;
    current = next;
    render(focus);
    updateCaption();
}

function launch() {
    window.location.href = links[current].href;
}

// Mouse: clicking a background tile brings it forward instead of opening it.
links.forEach((link, i) => {
    link.addEventListener('click', (event) => {
        if (i !== current) {
            event.preventDefault();
            select(i);
        }
    });
});

document.getElementById('hint-a').addEventListener('click', launch);
document.getElementById('hint-prev').addEventListener('click', () => select(current - 1));
document.getElementById('hint-next').addEventListener('click', () => select(current + 1));

// Keyboard
document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowRight':
        case 'd':
            select(current + 1);
            break;
        case 'ArrowLeft':
        case 'a':
            select(current - 1);
            break;
        case 'Home':
            select(0);
            break;
        case 'End':
            select(items.length - 1);
            break;
        case 'Enter':
        case ' ':
            if (event.target.closest('.hint')) return;
            launch();
            break;
        default:
            return;
    }
    event.preventDefault();
});

// Mouse wheel / trackpad
let wheelLock = 0;
window.addEventListener('wheel', (event) => {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 12 || performance.now() < wheelLock) return;
    wheelLock = performance.now() + 380;
    select(current + Math.sign(delta), false);
}, { passive: true });

// Touch swipe
let touchX = null;
window.addEventListener('touchstart', (event) => {
    touchX = event.touches[0].clientX;
}, { passive: true });
window.addEventListener('touchend', (event) => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) select(current - Math.sign(dx), false);
}, { passive: true });

// Gamepad: d-pad / left stick to browse, A to play.
const padState = { dir: 0, a: false, repeatAt: 0 };
function pollGamepad() {
    const pad = [...(navigator.getGamepads?.() ?? [])].find(Boolean);
    if (pad) {
        const stick = pad.axes[0] ?? 0;
        const dir = pad.buttons[15]?.pressed || stick > 0.5 ? 1
            : pad.buttons[14]?.pressed || stick < -0.5 ? -1 : 0;
        const now = performance.now();
        if (dir !== 0 && (dir !== padState.dir || now >= padState.repeatAt)) {
            select(current + dir);
            padState.repeatAt = now + (dir !== padState.dir ? 420 : 160);
        }
        padState.dir = dir;

        const a = pad.buttons[0]?.pressed ?? false;
        if (a && !padState.a) launch();
        padState.a = a;
    }
    requestAnimationFrame(pollGamepad);
}
window.addEventListener('gamepadconnected', () => requestAnimationFrame(pollGamepad), { once: true });

// Clock
const clock = document.getElementById('clock');
function tick() {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    clock.dateTime = now.toISOString();
}
tick();
setInterval(tick, 15000);

render(false);
