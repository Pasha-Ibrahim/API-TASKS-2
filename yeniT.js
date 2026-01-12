const main = document.getElementById("main-content");
const createLink = document.getElementById("create-link");
const oldLink = document.getElementById("old-link");

createLink.addEventListener("click", showCreateQuote);
oldLink.addEventListener("click", showOldQuotes);

const STORAGE_PREFIX = "quote_";

function showCreateQuote() {
  main.innerHTML = `
    <button id="new-quote">Create New Quote</button>
    <div id="quote-container"></div>
    <p id="status-msg" style="color:green;"></p>
  `;

  const newQuoteBtn = document.getElementById("new-quote");
  const quoteContainer = document.getElementById("quote-container");
  const statusMesaji = document.getElementById("status-msg");

  newQuoteBtn.addEventListener("click", async () => {
    const quoteData = await fetchQuote();
    if (quoteData) {
      quoteContainer.innerHTML = `
        <div class="quote-box">
          <p>${quoteData.quote}</p>
          <div class="buttons">
            <button id="save-quote">Yadda Saxla</button>
            <button id="cancel-quote">Ləğv et</button>
          </div>
        </div>
      `;

      document.getElementById("cancel-quote").addEventListener("click", () => {
        quoteContainer.innerHTML = "";
        statusMesaji.textContent = "";
      });

      document.getElementById("save-quote").addEventListener("click", () => {
        saveQuote(quoteData.quote);
        statusMesaji.textContent = "Quote yadda saxlanıldı!";
        quoteContainer.innerHTML = "";
      });
    }
  });
}
function showOldQuotes() {
  const quotes = getStoredQuotes();
  if (quotes.length === 0) {
    main.innerHTML = "<p>Yadda saxlanmış quote yoxdur.</p>";
    return;
  }

  main.innerHTML = quotes
    .map(
      (item) => `
    <div class="old-quote">
      <span>${item.value}</span>
      <span class="trash" data-key="${item.key}">🗑️</span>
    </div>
  `
    )
    .join("");

  document.querySelectorAll(".trash").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const key = e.target.dataset.key;
      deleteQuote(key);
      showOldQuotes();
    });
  });
}

async function fetchQuote() {
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();
    return data;
  } catch (err) {
    alert("Quote gətirilərkən xəta baş verdi!");
    console.error(err);
  }
}

function saveQuote(quote) {
  const key = STORAGE_PREFIX + Date.now();
  localStorage.setItem(key, quote);
}

function getStoredQuotes() {
  const quotes = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(STORAGE_PREFIX)) {
      quotes.push({ key, value: localStorage.getItem(key) });
    }
  }
  return quotes;
}

function deleteQuote(key) {
  localStorage.removeItem(key);
}
showCreateQuote();
