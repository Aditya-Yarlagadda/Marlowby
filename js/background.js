/** @type {(s: string) => HTMLElement} */
const $ = (s) => /** @type {HTMLElement} */ (document.querySelector(s));
const page = document.documentElement;
const toggle = $(".menu-toggle");
const links = $(".nav-links");

toggle.addEventListener("click", () => {
	const isOpen = links.classList.toggle("open");
	toggle.setAttribute("aria-expanded", String(isOpen));
	$(".cover").classList.toggle("invisible");
});

window.addEventListener("resize", () => {
	if (window.innerWidth > 850 && links.classList.contains("open")) {
		links.classList.remove("open");
		toggle.setAttribute("aria-expanded", "false");
		$(".cover").classList.add("invisible");
	}
}); // Makes sure to close the Navigation Window when resized past max

document.querySelectorAll('a[href^="#"]').forEach((link) => {
	link.addEventListener("click", (event) => {
		const href = link.getAttribute("href");
		if (!href || href === "#") return;
		const target = $(href);
		if (!target) return;

		event.preventDefault();
		target.scrollIntoView({ behavior: "smooth" });
	});
});
