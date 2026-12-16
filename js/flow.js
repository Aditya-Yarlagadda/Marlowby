// Reveals the About section when it scrolls into view. The hidden state is
// only applied here, so the content stays visible if this script fails to run.
// Targets the .about block itself, independent of where the #about anchor sits.
const about = document.querySelector(".about");

if (about) {
	about.classList.add("reveal");
	const reveal = () => about.classList.add("in");

	const aboutObserver = new IntersectionObserver(
		(entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				reveal();
				aboutObserver.disconnect();
			}
		},
		{ threshold: 0.25 },
	);
	aboutObserver.observe(about);

	// The hero's down-arrow jumps here; reveal on click so the animation plays
	// as the smooth scroll arrives rather than waiting on the observer.
	document.querySelectorAll('a[href="#about"]').forEach((link) => {
		link.addEventListener("click", () => setTimeout(reveal, 250));
	});
}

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
			flow.getAnimations({ subtree: true }).forEach((animation) => {
				if (paused) animation.pause();
				else animation.play();
			});
		});
	}
}
