const GROW_DURATION = 2;

export function startTimelineAnimation() {
  const section = document.querySelector('.timeline-page');
  if (!section || section.classList.contains('is-animating')) return;

  const line = section.querySelector('.timeline-page__line');
  const events = section.querySelectorAll('.timeline-page__event');

  if (line) {
    const lineRect = line.getBoundingClientRect();

    events.forEach((event) => {
      const rect = event.getBoundingClientRect();
      const dotCenterY = rect.top + 6;

      const progress = (dotCenterY - lineRect.top) / lineRect.height;
      const clamped = Math.min(1, Math.max(0, progress));

      event.style.setProperty('--delay', `${(clamped * GROW_DURATION).toFixed(2)}s`);
    });
  }

  section.classList.add('is-animating');
}
