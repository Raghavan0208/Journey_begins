let travelData = [];

fetch("travel_recommendation_api.json")
.then(res => res.json())
.then(data => travelData = data);

function searchPlaces() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const results = document.getElementById("results");
  results.innerHTML = "";

  let list = [];
  if (keyword.includes("beach")) list = travelData.beaches;
  else if (keyword.includes("temple")) list = travelData.temples;
  else if (keyword.includes("country")) list = travelData.countries;

  list.forEach(place => {
    let timeInfo = "";
    if (place.timeZone) {
      const options = {
        timeZone: place.timeZone,
        hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true
      };
      timeInfo = `<p>Local Time: ${new Date().toLocaleTimeString('en-US', options)}</p>`;
    }

    results.innerHTML += `
      <div class="card">
        <img src="${place.imageUrl}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        ${timeInfo}
      </div>`;
  });
}

function clearResults() {
  document.getElementById("searchInput").value = "";
  document.getElementById("results").innerHTML = "";
}
