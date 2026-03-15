async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Enter a city name");
        return;
    }

    const res = await fetch(`/api/weather/${city}`);

    const data = await res.json();

    const result = document.getElementById("result");

    if (data.message) {
        result.innerHTML = data.message;
        return;
    }

    result.innerHTML = `
<h3>${data.city}</h3>
<p>Temperature: ${data.temperature} °C</p>
<p>Condition: ${data.condition}</p>
`;

}