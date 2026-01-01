const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.querySelector("span").innerText = isDark ? "Light Mode" : "Dark Mode";
    const icon = themeBtn.querySelector("i");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
});

let allCountriesData = [];
const ApiData = async () => {
    try {
        const url = "https://restcountries.com/v3.1/all?fields=name,flags,population,region,area,capital";
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        const currentData = await response.json();
        allCountriesData = currentData;
        RenderCountry(allCountriesData)


    } catch (error) {
        console.error("Fetching failed:", error.message);
    }
}

const RenderCountry = (data) => {
    let CounrtriesWrap = document.querySelector(".countries-card_wrapper");
    if (!data || data.length === 0) {
        CounrtriesWrap.innerHTML = `
         <p style="font-size: 1.25rem;text-align: center;color: var(--text);">There is no Country try again after sometime</p>`
        return;
    }
    let cards = data.map(country => {
        const name = country.name.common;
        const flag = country.flags.png;
        const population = country.population.toLocaleString();
        const region = country.region;
        const capital = country.capital ? country.capital[0] : "N/A";
        return `
     <div class="country">
                    <div class="country_wrapper">
                        <div class="country-image">
                            <img src="${flag}" alt="Flag of ${name}">
                        </div>
                        <div class="country-info">
                            <div class="country-name">
                                <span>${name}</span>
                            </div>
                            <div class="info">
                                <div class="info-wrap">
                                    <p>Population</p>
                                    <span>${population}</span>
                                </div>
                                <div class="info-wrap">
                                    <p>Region</p>
                                    <span>${region}</span>
                                </div>
                                <div class="info-wrap">
                                    <p>Capital</p>
                                    <span>${capital}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`
    }).join('');
    CounrtriesWrap.innerHTML = cards;
}


const searchInp = document.querySelector("#search-input");
searchInp.addEventListener("input", () => {
    const searchValue = searchInp.value.toLowerCase().trim();
    let filterCountry = allCountriesData.filter(country => {
        return country.name.common.toLowerCase().includes(searchValue);
    });
    RenderCountry(filterCountry);
});

const sortOption = document.querySelector("#sortOption");
sortOption.addEventListener("change", () => {
    const selectedRegion = sortOption.value;
    if (selectedRegion === "filter") {
        RenderCountry(allCountriesData);
        return;
    }
    const filteredData = allCountriesData.filter(country => {
        return country.region === selectedRegion;
    });

    RenderCountry(filteredData);
});
ApiData();