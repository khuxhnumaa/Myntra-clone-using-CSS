const apiKey = "40a0b2ccbeaf4453b62134532262801";

function getWeather() {
    const location = document.getElementById("locationInput").value;
    const resultDiv = document.getElementById("weatherResult");

    if (location === "") {
        resultDiv.innerHTML = "Please enter a location.";
        return;
    }

    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = "Location not found.";
            } else {
                const temp = data.current.temp_c;
                const condition = data.current.condition.text;
                const city = data.location.name;

                resultDiv.innerHTML = `
                    <strong>${city}</strong><br>
                    Temperature: ${temp}°C<br>
                    Condition: ${condition}
                `;
            }
        })
        .catch(error => {
            resultDiv.innerHTML = "Error fetching weather data.";
        });
}
