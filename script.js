const greeting = document.querySelector("p");
const demoButton = document.querySelector("#demo-button");

demoButton.addEventListener("click", () => {
	greeting.textContent = "Hello from JavaScript!";
});
