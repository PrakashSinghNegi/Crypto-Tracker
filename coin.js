const params = new URLSearchParams(window.location.search);

const coinId = params.get("id");

const container = document.getElementById("coinContainer")

async function loadCoin() {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&sparkline=true`);
    const data = await response.json();
    const price = data.market_data.current_price.usd;
    const desc = data.description.en?.slice(0, 400) + "...";
    const change = data.market_data.price_change_percentage_24h;

    container.innerHTML = `
       <div class="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg
            flex flex-col lg:flex-row gap-8">

  <div class="flex-1 flex flex-col justify-center items-center">
    <div class="flex items-center gap-4">
      <img src="${data.image.large}" class="w-20 h-20 rounded-full" />

      <div>
        <h2 class="text-2xl font-bold">
          ${data.name}
          <span class="text-gray-500 text-sm uppercase">
            (${data.symbol})
          </span>
        </h2>

        <p class="text-3xl font-semibold mt-2">
          $${price.toLocaleString()}
        </p>

        <p class="mt-1 text-sm font-medium
          ${change > 0 ? 'text-green-500' : 'text-red-500'}">
          ${change > 0 ? '▲' : '▼'} ${change.toFixed(2)}%
        </p>
      </div>
    </div>

    <!-- LINKS -->
    <div class="flex gap-4 mt-6">
      <a href="${data.links.homepage[0]}"
         target="_blank"
         class="px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500
                hover:bg-blue-500 hover:text-white transition">
        🌐 Website
      </a>

      <a href="https://twitter.com/${data.links.twitter_screen_name}"
         target="_blank"
         class="px-4 py-2 rounded-lg bg-sky-500/10 text-sky-500
                hover:bg-sky-500 hover:text-white transition">
        🐦 Twitter
      </a>
    </div>
  </div>

  <!-- RIGHT : Details -->
  <div class="flex-1 space-y-6">

    <!-- ABOUT -->
    <div>
      <h3 class="text-lg font-semibold mb-2">About</h3>
      <p class="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-4">
        ${desc}
      </p>
    </div>

    <!-- SUPPLY -->
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
        <p class="text-sm text-gray-500">Total Supply</p>
        <p class="font-semibold">
          ${data.market_data.total_supply?.toLocaleString() || "N/A"}
        </p>
      </div>

      <div class="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
        <p class="text-sm text-gray-500">Max Supply</p>
        <p class="font-semibold">
          ${data.market_data.max_supply?.toLocaleString() || "N/A"}
        </p>
      </div>
    </div>
  </div>
</div>
    `;

    renderChart(data);
}
loadCoin()

function renderChart(data) {
    const prices = data.market_data.sparkline_7d.price;
    const ctx = document.getElementById("chart");

    new Chart(ctx, {
    type: 'line',
    data: {
      labels: prices.map((_, i) => i),
      datasets: [
        {
          data: prices,
          borderWidth: 2,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        x: { display: false }
      }
    }
  });
}