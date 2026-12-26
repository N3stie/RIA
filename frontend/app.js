document.querySelectorAll('.memory-card').forEach((card) => {
	card.addEventListener('click', () => {
		const isOpen = card.getAttribute('aria-pressed') === 'true';
		card.setAttribute('aria-pressed', String(!isOpen));
	});
});

document.querySelector('#open-birthday')?.addEventListener('click', () => {
	document.querySelector('#birthday-prompt')?.classList.add('is-dismissed');
});