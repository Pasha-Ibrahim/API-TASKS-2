const setLoading = () => {
  if (isloading) {
    loadingBar.style.display = "block";
  } else {
    loadingBar.style.display = "none";
  }
};
const sentences = document.getElementById("sentences");
const endpoint = "https://dummyjson.com/quotes";
const loadingBar = document.getElementById("loadingBar");
let isloading = true;
setLoading();

axios.get(endpoint).then((res) => {
  if (res.status === 200) {
    res.data.quotes.forEach((sentence) => {
      sentences.innerHTML += `<div class="sentence">
      <h2>${sentence.id}</h2>
        <h2>${sentence.author}</h2>
        <p>${sentence.quote}</p>
        </div>`;
    });
  }
  isloading = false;
  setLoading();
});
