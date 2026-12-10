export function startWeddingTimer() {
	const targetDate = new Date('2022-06-18T00:00:00');
	const animationDuration = 1500;

	const daysEl = document.getElementById('days');
	const hoursEl = document.getElementById('hours');
	const minutesEl = document.getElementById('minutes');
	const secondsEl = document.getElementById('seconds');

	if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

	daysEl.textContent = '0';
	hoursEl.textContent = '00';
	minutesEl.textContent = '00';
	secondsEl.textContent = '00';

	function getTimeValues() {
		const now = new Date();
		let diff = Math.floor((now - targetDate) / 1000);
		if (diff < 0) diff = 0;

		const days = Math.floor(diff / 86400);
		diff %= 86400;
		const hours = Math.floor(diff / 3600);
		diff %= 3600;
		const minutes = Math.floor(diff / 60);
		const seconds = diff % 60;

		return { days, hours, minutes, seconds };
	}

	function update() {
		const { days, hours, minutes, seconds } = getTimeValues();

		daysEl.textContent = days;
		hoursEl.textContent = String(hours).padStart(2, '0');
		minutesEl.textContent = String(minutes).padStart(2, '0');
		secondsEl.textContent = String(seconds).padStart(2, '0');
	}

	function animateCounters() {
		const startTime = performance.now();

		function step(currentTime) {
			const elapsed = currentTime - startTime;
			const progress = Math.min(elapsed / animationDuration, 1);
			const easeOut = 1 - Math.pow(1 - progress, 3);

			const target = getTimeValues();

			daysEl.textContent = Math.floor(target.days * easeOut);
			hoursEl.textContent = String(Math.floor(target.hours * easeOut)).padStart(2, '0');
			minutesEl.textContent = String(Math.floor(target.minutes * easeOut)).padStart(2, '0');
			secondsEl.textContent = String(Math.floor(target.seconds * easeOut)).padStart(2, '0');

			if (progress < 1) {
				requestAnimationFrame(step);
			} else {
				update();
				setInterval(update, 1000);
			}
		}

		requestAnimationFrame(step);
	}

	const timerSection = document.querySelector('.timer') || daysEl.parentElement;

	if (timerSection && 'IntersectionObserver' in window) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						animateCounters();
						observer.disconnect();
					}
				});
			},
			{ threshold: 0.2 }
		);
		observer.observe(timerSection);
	} else {
		animateCounters();
	}
}