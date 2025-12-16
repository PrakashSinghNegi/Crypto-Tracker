const cardsContainer = document.getElementById('cards');
const container = document.querySelector('.container')
const API_URL = 
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc";
let coins = [];
let filteredData;
let watchlistCoins;
async function loadWatchlist() {
    let watchlistData = localStorage.getItem("watchlist");
    watchlistCoins = JSON.parse(watchlistData); 
    if(watchlistCoins.length !== 0) {
    
        const res = await fetch(API_URL);
        coins =  await res.json();

        filteredData = coins.filter(coin => watchlistCoins.includes(coin.id));
        
        renderCards(filteredData);
    }else {
        container.innerHTML = `
            <div class="bg-gray-400 p-10 rounded-lg mt-10 w-full">
               <h1 class=" text-gray-700 text-3xl font-bold text-center mb-6">Crypto Tracker Watchlist</h1>
               <h2 class="font-bold text-center text-2xl text-red-500">No coins in the watchlist</h2>
            </div>
        `
    }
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
                 <button class="remove p-2 rounded-full bg-gray-100 hover:bg-gray-300 cursor-pointer  ">
                   <i class="text-gray-600 fa-solid fa-x"></i>
                 </button>
              </div>
            </div>
        `;

        const removeBtn = card.querySelector('.remove');
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            filteredData = filteredData.filter(el => coin.id !== el.id);
            watchlistCoins = watchlistCoins.filter(el => coin.id !== el);
            
            localStorage.setItem("watchlist", JSON.stringify(watchlistCoins));
            renderCards(filteredData);
        })

        card.addEventListener('click', () => {
          window.location.href = `coin.html?id=${coin.id}`;
        })

       
        cardsContainer.appendChild(card);
    });
}


loadWatchlist();