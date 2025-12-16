const search = document.getElementById("search");
const cardsContainer = document.getElementById('cards')
const priceUp = document.getElementById('sort-by-price-up');
const priceDown = document.getElementById('sort-by-price-down');
const marketCap = document.getElementById('sort-by-price-market');
const hrChange = document.getElementById('sort-by-price-hr-change');
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const watchlistbtn = document.getElementById("watchlistbtn");

const API_URL = 
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc";
let coins = [];
let watchlistEl = [];

async function fetchData() {
  const response = await fetch(API_URL);
  coins = await response.json()
  console.log(coins)
  renderCards(coins);
}

function renderCards(data) {
    cardsContainer.innerHTML = "";

    data.forEach(coin => {
        const price = Number(coin.current_price).toFixed(2);
        const change = Number(coin.market_cap_change_percentage_24h).toFixed(2);
        const marketCap = Number(coin.market_cap).toLocaleString();

        const card = document.createElement("div");

        card.className =
            "bg-white dark:bg-gray-700 p-5 rounded-xl shadow hover:shadow-xl transition duration-300";

        card.innerHTML = `
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-semibold">${coin.name}</h2>
                <span class="uppercase text-gray-500">${coin.symbol}</span>
            </div>

            <div class="flex justify-between">
              <div>
                <p class="text-lg font-bold">$${price}</p>

                <p class="mt-2 ${change >= 0 ? "text-green-600" : "text-red-600"}">
                    ${change}% (24h)
                </p>

                <p class="mt-2 text-gray-600">
                    Market Cap: $${marketCap}
                </p>
              </div>
              <div class="flex flex-col justify-between items-center">
                 <img class="h-8 w-8" src="${coin.image}"/>
                 <button class="watchlistBtn p-2 rounded-full bg-gray-100 hover:bg-gray-300 cursor-pointer  ">
                   <i class="fa-regular fa-bookmark "></i>
                 </button>
              </div>
            </div>
        `;

        const watchlist = card.querySelector('.watchlistBtn');
        const icon = watchlist.querySelector("i");
        watchlist.addEventListener('click', (e) => {
          e.stopPropagation();
          let data = localStorage.getItem("watchlist");
          data = data ? JSON.parse(data) : [];

          
          if(!data.includes(coin.id)) {
            data.push(coin.id);
            
            icon.classList.replace("fa-regular", "fa-solid")
          }else {
            data = data.filter(el => el !== coin.id);
            icon.classList.replace("fa-solid", "fa-regular")
          }
          localStorage.setItem("watchlist", JSON.stringify(data));
        })

        card.addEventListener('click', () => {
          window.location.href = `coin.html?id=${coin.id}`;
        })

       

        cardsContainer.appendChild(card);
    });
}


search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
 
  const filtered = coins.filter(coin => {
    return coin.name.toLowerCase().includes(value) || 
    coin.symbol.toLowerCase().includes(value);
  })

  renderCards(filtered)
})

priceUp.addEventListener('click', () => {
  coins.sort((a, b) => {
     return b.current_price - a.current_price;
  })
  renderCards(coins)
})

priceDown.addEventListener('click', () => {
  coins.sort((a, b) => {
     return a.current_price - b.current_price;
  })
  renderCards(coins)
})

marketCap.addEventListener('click', () => {
  coins.sort((a, b) => {
     return b.market_cap - a.market_cap;
  })
  renderCards(coins)
})

hrChange.addEventListener('click', () => {
  coins.sort((a, b) => {
     return b.price_change_percentage_24h - a.price_change_percentage_24h;
  })
  renderCards(coins)
})

//watchlist button;
watchlistbtn.addEventListener('click', () => {
  window.location.href = "watchlist.html"
})

//theme change script
if(localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  themeToggle.textContent = "☀️"
}

themeToggle.addEventListener('click', () => {
  html.classList.toggle("dark");

  if(html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  }else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙"
  }
})
fetchData()
