/* ============================================================
   EIA (#eia) — hero data streams
   Same as the case study (adapted from codepen.io/timhjellum/pen/ExomJOK):
   vertical and faint, in EIA blue-green plus the chart's red;
   every stream rolls its own size, colour and speed.
   Reduced motion: the streams hold still (eia.less).
   Loaded on demand by cases.js.
   ============================================================ */
function initStreams() {
	const stage = document.querySelector('.eia .hero-streams');
	if (!stage || stage.childElementCount) return;

	const COUNT = 52;
	const r = (min, max) => min + Math.random() * (max - min);

	for (let i = 0; i < COUNT; i++) {
		const el = document.createElement('span');
		const dur = r(45, 160);
		el.style.left = `${r(0, 98)}%`;
		el.style.width = `${r(2, 12)}px`;
		el.style.height = `${r(60, 320)}px`;
		// every third stream takes the chart's candlestick red; the rest run EIA green (150) through blue (215)
		el.style.background =
			i % 3 === 2
				? `hsl(${r(338, 352)} 80% 60% / ${r(0.06, 0.2)})`
				: `hsl(${r(150, 215)} 75% 62% / ${r(0.06, 0.22)})`;
		el.style.animationDuration = `${dur}s`;
		el.style.animationDelay = `${-r(0, dur)}s`;
		stage.appendChild(el);
	}
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initStreams);
} else {
	initStreams();
}
