import { bottomDrawer } from '../drawer/index.js';

const themeButtons = document.querySelectorAll('.calculator__themes-input');
const root = document.documentElement;

themeButtons.forEach(themeBtn => {
	themeBtn.addEventListener('click', () => {
		const theme = themeBtn.dataset.value;
		root.setAttribute('data-theme', theme);

		localStorage.setItem('theme', theme);

		bottomDrawer.close();
	});
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
	root.setAttribute('data-theme', savedTheme);
	const currentBtn = document.querySelector(`[data-theme="${savedTheme}"]`);
	if (currentBtn) currentBtn.checked = true;
}
