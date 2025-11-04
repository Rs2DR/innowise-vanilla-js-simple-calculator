import { drawer } from '../drawer/index.js';

export class ThemeSwitcher {
	constructor() {
		this.root = document.documentElement;
		this.themeButtons = document.querySelectorAll('.calculator__themes-input');
		this.media = window.matchMedia('(prefers-color-scheme: dark)');
		this.storageKey = 'theme';

		this.init();
	}

	init() {
		this.loadTheme();
		this.attachEvents();
		this.media.addEventListener('change', () => this.handleSystemChange());
	}

	loadTheme() {
		const theme = localStorage.getItem(this.storageKey);

		if (!theme || theme === 'default') {
			this.applyTheme(this.detectSystemTheme(), false);
			this.setSelected('default');
			return;
		}

		this.applyTheme(theme, false);
		this.setSelected(theme);
	}

	detectSystemTheme() {
		return this.media.matches ? 'dark' : 'light';
	}

	handleSystemChange() {
		const theme = localStorage.getItem(this.storageKey);

		if (theme === 'default') {
			this.applyTheme(this.detectSystemTheme(), false);
		}
	}

	applyTheme(theme, save = true) {
		if (theme === 'default') {
			theme = this.detectSystemTheme();
		}

		this.root.setAttribute('data-theme', theme);

		if (save) localStorage.setItem(this.storageKey, theme);
	}

	setSelected(theme) {
		this.themeButtons.forEach(btn => {
			btn.checked = btn.dataset.value === theme;
		});
	}

	attachEvents() {
		this.themeButtons.forEach(btn => {
			btn.addEventListener('click', () => {
				const theme = btn.dataset.value;

				if (theme === 'default') {
					localStorage.setItem(this.storageKey, 'default');
					this.applyTheme('default');
				} else {
					this.applyTheme(theme);
				}

				this.setSelected(theme);
				drawer.close();
			});
		});
	}
}
