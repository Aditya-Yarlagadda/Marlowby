// Starts the "How It Works" animation once the section scrolls into view,
// and wires the pause/play button.
const flow = document.querySelector(".flow-diagram");

if (flow) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					flow.classList.add("play");
					observer.disconnect();
				}
			});
		},
		{ threshold: 0.4 },
	);
	observer.observe(flow);

	const pauseButton = document.querySelector(".flow-pause");
	if (pauseButton) {
		pauseButton.addEventListener("click", () => {
			const paused = flow.classList.toggle("paused");
			pauseButton.setAttribute("aria-pressed", String(paused));
			pauseButton.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");

			// Pause every running CSS animation inside the diagram directly, so the
			// result does not depend on stylesheet ordering or specificity.
			flow.getAnimations({ subtree: true }).forEach((animation) => {
				if (paused) animation.pause();
				else animation.play();
			});
		});
	}
}
