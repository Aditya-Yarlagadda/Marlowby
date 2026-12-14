const billing = /** @type {HTMLInputElement} */ ($("#billing"));
const yearly = $(".plans.yearly");
const monthly = $(".plans.monthly");

$("#billing").addEventListener("change", () => {
    const showYearly = billing.checked;
    yearly.classList.toggle("active", showYearly)
    monthly.classList.toggle("active", !showYearly);

    yearly.inert = !showYearly;
    monthly.inert = showYearly;
})