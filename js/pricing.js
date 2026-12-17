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
const PLANS = {
	"Sampler-Monthly": { name: "Sampler", price: 29, cycle: "month" },
	"Explorer-Monthly": { name: "Explorer", price: 49, cycle: "month" },
	"Adventurer-Monthly": { name: "Adventurer", price: 69, cycle: "month" },
	"Sampler-Yearly": { name: "Sampler", price: 313, cycle: "year" },
	"Explorer-Yearly": { name: "Explorer", price: 529, cycle: "year" },
	"Adventurer-Yearly": { name: "Adventurer", price: 745, cycle: "year" },
};

const SHIPPING_PER_BOX = 9;
const OUTSIDE_US = "OUTSIDE";
const NON_MAINLAND = new Set(["AK", "HI", "PR", "GU", "VI", "AS", "MP", OUTSIDE_US]);

const STATES = [
	["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
	["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"], ["FL", "Florida"],
	["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"],
	["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"],
	["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"],
	["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"],
	["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"],
	["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"],
	["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"],
	["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"],
	["WY", "Wyoming"],
	["PR", "Puerto Rico"], ["GU", "Guam"], ["VI", "U.S. Virgin Islands"], ["AS", "American Samoa"], ["MP", "Northern Mariana Islands"],
	[OUTSIDE_US, "Outside the US"],
];

const checkoutCover = $("#checkout-cover");
const checkout = $("#checkout");
const checkoutForm = /** @type {HTMLFormElement} */ ($("#checkout-form"));
const stateSelect = /** @type {HTMLSelectElement} */ ($("#co-state"));
const outsideField = $("#co-outside-field");
const outsideInput = /** @type {HTMLTextAreaElement} */ ($("#co-outside"));
const shippingNote = $("#shipping-note");
const checkoutError = $("#checkout-error");
const checkoutSuccess = $("#checkout-success");
const successMsg = $("#success-msg");

/** @type {{name: string, price: number, cycle: string} | null} */
let activePlan = null;
/** @type {HTMLElement | null} */
let lastTrigger = null;

for (const [code, label] of STATES) {
	const option = document.createElement("option");
	option.value = code;
	option.textContent = label;
	stateSelect.appendChild(option);
}

const money = (/** @type {number} */ n) => `$${n.toFixed(2)}`;

function updateTotals() {
	if (!activePlan) return;
	const boxes = activePlan.cycle === "year" ? 12 : 1;
	const outsideMainland = NON_MAINLAND.has(stateSelect.value);
	const shipping = outsideMainland ? SHIPPING_PER_BOX * boxes : 0;

	outsideField.classList.toggle("hidden", stateSelect.value !== OUTSIDE_US);
	shippingNote.classList.toggle("hidden", !outsideMainland);

	$("#total-plan").textContent = money(activePlan.price);
	$("#total-shipping").textContent = shipping
		? boxes > 1
			? `${money(shipping)} ($${SHIPPING_PER_BOX} × ${boxes} boxes)`
			: money(shipping)
		: "Free";
	$("#total-grand").textContent = money(activePlan.price + shipping);
}

function openCheckout(/** @type {HTMLElement} */ button) {
	const plan = PLANS[button.id];
	if (!plan) return;
	activePlan = plan;
	lastTrigger = button;

	$("#checkout-title").textContent = plan.name;
	$("#checkout-billing").textContent =
		plan.cycle === "year" ? `$${plan.price} billed yearly` : `$${plan.price} billed monthly`;

	checkoutForm.reset();
	checkoutForm.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
	checkoutError.classList.add("hidden");
	checkoutSuccess.classList.add("hidden");
	checkoutForm.querySelectorAll(".field, .totals, .checkout-submit").forEach((el) => el.classList.remove("hidden"));
	updateTotals();

	document.body.classList.add("checkout-open");
	checkoutCover.classList.add("open");
	checkout.classList.add("open");
	checkout.setAttribute("aria-hidden", "false");
	setTimeout(() => $("#co-name").focus(), 350);
}

function closeCheckout() {
	checkoutCover.classList.remove("open");
	checkout.classList.remove("open");
	checkout.setAttribute("aria-hidden", "true");
	document.body.classList.remove("checkout-open");
	lastTrigger?.focus();
}

document.querySelectorAll(".pricing-btn").forEach((button) => {
	button.addEventListener("click", () => openCheckout(/** @type {HTMLElement} */ (button)));
});

stateSelect.addEventListener("change", updateTotals);
checkoutCover.addEventListener("click", closeCheckout);
$("#checkout-close").addEventListener("click", closeCheckout);
$("#success-close").addEventListener("click", closeCheckout);
checkout.addEventListener("click", (event) => {
	if (event.target === checkout) closeCheckout();
});
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && checkout.classList.contains("open")) closeCheckout();
});

checkoutForm.addEventListener("submit", (event) => {
	event.preventDefault();
	if (!activePlan) return;

	const fields = [
		/** @type {HTMLInputElement} */ ($("#co-name")),
		/** @type {HTMLInputElement} */ ($("#co-email")),
		/** @type {HTMLInputElement} */ ($("#co-address")),
		stateSelect,
	];
	if (stateSelect.value === OUTSIDE_US) fields.push(outsideInput);

	let valid = true;
	for (const field of fields) {
		const ok = field.value.trim() !== "" && field.checkValidity();
		field.classList.toggle("invalid", !ok);
		if (!ok) valid = false;
	}
	checkoutError.classList.toggle("hidden", valid);
	if (!valid) return;

	const name = /** @type {HTMLInputElement} */ ($("#co-name")).value.trim().split(" ")[0];
	const destination =
		stateSelect.value === OUTSIDE_US
			? "your international address"
			: stateSelect.options[stateSelect.selectedIndex].textContent;
	successMsg.textContent = `Thanks, ${name}! Your ${activePlan.name} plan is confirmed. Your first box will ship to ${destination} and a receipt for ${$("#total-grand").textContent} is on its way to your email.`;

	checkoutForm.querySelectorAll(".field, .totals, .checkout-submit, .shipping-note").forEach((el) => el.classList.add("hidden"));
	checkoutSuccess.classList.remove("hidden");
});
