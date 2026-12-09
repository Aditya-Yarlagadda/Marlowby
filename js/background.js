/** @type {(s: string) => HTMLElement} */
const $ = (s) => document.querySelector(s);
const page = document.documentElement;
const toggle = $(".menu-toggle")
const links = $(".nav-links")

toggle.addEventListener("click", () => {
	const isOpen = links.classList.toggle("open")
	toggle.setAttribute("aria-expanded", isOpen)
	$(".cover").classList.toggle("invisible")
})