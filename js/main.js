import '../scss/main.scss';
import { letterShow } from './moduls/letter.js';
import { startWeddingTimer } from './moduls/timer.js';
import { initSlider } from './moduls/slider.js';
import { startTimelineAnimation } from './moduls/timeline.js';
import { initLightBox } from './moduls/lightBox.js';
import { initFactsAnimation } from './moduls/facts.js';

document.addEventListener('DOMContentLoaded', () => {
	startWeddingTimer();
	initSlider();
	initLightBox();
    letterShow();
	initFactsAnimation();

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					startTimelineAnimation();
					observer.disconnect();
				}
			});
		},
		{ threshold: 0.2 }
	);

	const timelineSection = document.querySelector('.timeline-page');
	if (timelineSection) {
		observer.observe(timelineSection);
	} else {
		startTimelineAnimation();
	}
});