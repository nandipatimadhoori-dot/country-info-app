async function getCountry() {

    let country = document.getElementById("countryInput").value;

    let loading = document.getElementById("loading");

    let result = document.getElementById("result");

    loading.innerHTML = "Loading...";

    result.innerHTML = "";

    try {

        let response = await fetch("https://restcountries.com/v3.1/name/" + country);

        if (!response.ok) {
            throw new Error("Country not found");
        }

        let data = await response.json();

        loading.innerHTML = "";

        result.innerHTML = `
            <img src="${data[0].flags.png}" width="100">
            <h2>${data[0].name.common}</h2>
            <p><b>Capital:</b> ${data[0].capital[0]}</p>
            <p><b>Region:</b> ${data[0].region}</p>
            <p><b>Population:</b> ${data[0].population}</p>
        `;

    } catch (error) {

        loading.innerHTML = "";

        result.innerHTML = "<h3>Country not found!</h3>";

    }

}