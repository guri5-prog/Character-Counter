const textarea = document.getElementById("message");
const charCount = document.getElementById("charCount");
const maxLength = 150;

textarea.addEventListener("input", () => {
    charCount.textContent = textarea.value.length;
});
