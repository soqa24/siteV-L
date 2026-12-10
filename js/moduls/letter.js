export function letterShow() {
	const sealBtn = document.getElementById('sealBtn');
	const envelope = document.getElementById('envelope');
	const content = document.getElementById('content');

	if (!sealBtn || !envelope) return;

	sealBtn.addEventListener('click', () => {
		envelope.classList.add('envelope--opened');

		if (content) {
			content.classList.add('is-visible');
		}

		document.body.classList.remove('locked');

		setTimeout(() => {
			envelope.remove();
		}, 1400);
	});
}