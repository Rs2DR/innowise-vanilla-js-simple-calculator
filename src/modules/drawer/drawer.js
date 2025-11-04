export class Drawer {
	constructor(drawerOverlay, drawerContainer, drawerHandle, drawerToggleBtn) {
		this.startY = 0;
		this.currentY = 0;
		this.isDragging = false;
		this.overlay = drawerOverlay;
		this.drawer = drawerContainer;
		this.handle = drawerHandle;
		this.toggleBtn = drawerToggleBtn;
		this.init();
	}

	init() {
		this.toggleBtn.addEventListener('click', this.open.bind(this));
		this.overlay.addEventListener('click', this.outsideClick.bind(this));

		[this.handle, this.drawer].forEach(el => {
			el.addEventListener('touchstart', this.onDragStart.bind(this));
			el.addEventListener('mousedown', this.onDragStart.bind(this));
		});

		window.addEventListener('touchmove', this.onDragMove.bind(this));
		window.addEventListener('touchend', this.onDragEnd.bind(this));
		window.addEventListener('mousemove', this.onDragMove.bind(this));
		window.addEventListener('mouseup', this.onDragEnd.bind(this));
	}

	open() {
		this.overlay.classList.add('open');
		this.toggleBtn.classList.add('open');
	}

	close() {
		this.drawer.style.transform = 'translateY(100%)';
		this.drawer.style.transition = 'transform 0.3s ease';
		setTimeout(() => {
			this.overlay.classList.remove('open');
			this.toggleBtn.classList.remove('open');
			this.drawer.style.transform = '';
		}, 200);
	}

	outsideClick(e) {
		if (e.target === this.overlay) this.close();
	}

	onDragStart(e) {
		if (e.target.closest('[data-no-drag]')) return;

		this.isDragging = true;
		this.drawer.style.transition = 'none';
		if (e.type === 'touchstart') {
			this.startY = e.touches[0].clientY;
		} else {
			this.startY = e.clientY;
			e.preventDefault();
		}
	}

	onDragMove(e) {
		if (!this.isDragging) return;
		if (e.type === 'touchmove') this.currentY = e.touches[0].clientY;
		else this.currentY = e.clientY;

		const diff = this.currentY - this.startY;

		if (this.overlay.classList.contains('open') && diff > 0) {
			this.drawer.style.transform = `translateY(${diff}px)`;
		} else if (!this.overlay.classList.contains('open') && diff < 0) {
			const offset = Math.max(diff, -300);
			this.drawer.style.transform = `translateY(${100 + offset / 3}%)`;
			this.overlay.style.opacity = Math.min(1, Math.max(0, -diff / 300));
		}
	}

	onDragEnd() {
		if (!this.isDragging) return;
		this.isDragging = false;

		const diff = this.currentY - this.startY;
		const threshold = 140;

		if (this.overlay.classList.contains('open') && diff > threshold) {
			this.close();
		} else if (!this.overlay.classList.contains('open') && diff < -threshold) {
			this.overlay.classList.add('open');
		} else {
			this.drawer.style.transform = '';
			this.overlay.style.opacity = '';
		}
	}
}
