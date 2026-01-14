const setLoading = () => {
  if (isLoading) {
    loader.style.display = "block";
  } else {
    loader.style.display = "none";
  }
};
const users = document.getElementById("users");
const endpoint = "https://dummyjson.com/carts";
const loader = document.getElementById("loader");
let isLoading = true;
setLoading();

axios.get(endpoint).then((res) => {
  if (res.status === 200) {
    res.data.carts.forEach((user) => {
      users.innerHTML += `<div class="user">
    <h2> UserId:${user.userId}</h2>
     <h2> Total:${user.total}</h2>
     <h2> Total products:${user.totalProducts}</h2>
    ${user.products
      .map((product) => `<img src="${product.thumbnail}">`)
      .join("")}
    </div>`;
    });
    isLoading = false;
    setLoading();
  }
});
