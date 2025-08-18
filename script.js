
const wordInput = document.getElementById("wordInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");


function isPalindrome(word) {
  const cleaned = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}


checkBtn.addEventListener("click", () => {
  const word = wordInput.value;
  if (word.trim() === "") {
    result.textContent = "⚠️ Please enter a word!";
    result.style.color = "orange";
    return;
  }



  if (isPalindrome(word)) {
    result.textContent = `"${word}" is a Palindrome!`;
    result.style.color = "green";
  } else {
    result.textContent = `"${word}" is NOT a Palindrome.`;
    result.style.color = "red";
  }
});
