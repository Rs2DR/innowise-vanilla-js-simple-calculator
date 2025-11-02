const drawer = document.querySelector('.calculator__drawer');
const handle = document.querySelector('.calculator__drawer-handle');
const btn = document.querySelector('.calculator__menu-button--red');

let startY = 0;
let currentY = 0;
let isDragging = false;

function toggleDrawer() {
	drawer.classList.toggle('open');
}

btn.addEventListener('click', () => toggleDrawer());

handle.addEventListener('touchstart', e => {
	isDragging = true;
	startY = e.touches[0].clientY;
	drawer.style.transition = 'none';
});

window.addEventListener('touchmove', e => {
	if (!isDragging) return;

	currentY = e.touches[0].clientY;
	const diff = currentY - startY;

	if (drawer.classList.contains('open') && diff > 0) {
		drawer.style.transform = `translateY(${diff}px)`;
	} else if (!drawer.classList.contains('open') && diff < 0) {
		const offset = Math.max(diff, -300);
		drawer.style.transform = `translateY(${100 + offset / 3}%)`;
	}
});

window.addEventListener('touched', e => {
	if (!isDragging) return;
	isDragging = false;
	drawer.style.transition = 'transform 0.3s ease';
	const diff = currentY - startY;
	const threshold = 80;
	if (drawer.classList.contains('open') && diff > threshold) {
		drawer.classList.remove('open');
	} else if (!drawer.classList.contains('open') && diff < -threshold) {
		drawer.classList.add('open');
	}
	drawer.style.transform = '';
});
