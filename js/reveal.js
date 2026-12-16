// Reveals any element marked data-reveal once it scrolls into view.
// The hidden state is applied here, so content stays visible without JS.
const targets = document.querySelectorAll("[data-reveal]");

if (targets.length) {
	targets.forEach((el) => el.classList.add("reveal"));

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("in");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.3, rootMargin: "0px 0px -5% 0px" },
	);
	targets.forEach((el) => observer.observe(el));
}
