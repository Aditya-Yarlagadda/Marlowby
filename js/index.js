/** @type {(s: string) => HTMLElement} */

function animateAbout() {
    $(".about").classList.add("ease-in")
    $(".bottom-header").removeEventListener("click", animateAbout)
}

$(".bottom-header").addEventListener("click", animateAbout)