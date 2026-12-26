document.querySelectorAll('.memory-card').forEach((card) => {
	card.addEventListener('click', () => {
		const isOpen = card.getAttribute('aria-pressed') === 'true';
		card.setAttribute('aria-pressed', String(!isOpen));
	});
});

document.querySelector('#open-birthday')?.addEventListener('click', () => {
	document.querySelector('#birthday-prompt')?.classList.add('is-dismissed');
});

const birthdayMusic = document.querySelector('#birthday-music');
const musicToggle = document.querySelector('#music-toggle');
const musicLabel = musicToggle?.querySelector('.music-label');

const updateMusicControl = (isPlaying) => {
	musicToggle?.setAttribute('aria-pressed', String(isPlaying));
	if (musicLabel) musicLabel.textContent = isPlaying ? 'Pause music' : 'Play music';
};

musicToggle?.addEventListener('click', async () => {
	if (!birthdayMusic) return;

	if (birthdayMusic.paused) {
		try {
			await birthdayMusic.play();
		} catch {
			if (musicLabel) musicLabel.textContent = 'Music unavailable';
		}
	} else {
		birthdayMusic.pause();
	}
});

birthdayMusic?.addEventListener('play', () => updateMusicControl(true));
birthdayMusic?.addEventListener('pause', () => updateMusicControl(false));

const memoryCodeForm = document.querySelector('#memory-code-form');
const memoryCodeInput = document.querySelector('#memory-code');
const codeFeedback = document.querySelector('#code-feedback');

memoryCodeForm?.addEventListener('submit', (event) => {
	event.preventDefault();
	const enteredCode = memoryCodeInput?.value.trim() ?? '';

	if (!/^\d{6}$/.test(enteredCode)) {
		if (codeFeedback) codeFeedback.textContent = 'Please enter all six digits.';
		memoryCodeInput?.focus();
		return;
	}

	if (enteredCode !== '080726') {
		if (codeFeedback) codeFeedback.textContent = 'That code is not quite right. Try again.';
		memoryCodeInput?.select();
		return;
	}

	const revealTab = window.open('yes.html', '_blank');
	if (!revealTab) {
		if (codeFeedback) codeFeedback.textContent = 'Allow pop-ups to open your surprise.';
		return;
	}
	revealTab.opener = null;
	if (codeFeedback) codeFeedback.textContent = 'Unlocked! Your surprise opened in a new tab.';
});