const cardItems = document.getElementById("items")
const loaderImg = document.querySelector(".loader_active");

const url = ' https://students.netoservices.ru/nestjs-backend/slow-get-courses';

loaderImg.style.display = 'block';

fetch(url, {
    method: "GET",
    }).then((data) => {
        return data.json();
    }).then((info) => {

        loaderImg.style.display = 'none';

        const valutes = info.response.Valute;

        for (const key in valutes) {
            if(valutes.hasOwnProperty(key)) {
                renderInfo(valutes[key], cardItems);
        };
    };
});


function renderInfo(data, parentElement) {

   const container = document.createElement('div');
   container.className = 'item';

    container.innerHTML = `
        <div class="item__code">${data.CharCode}</div>
        <div class="item__value">${data.Value}</div>
        <div class="item__currency">руб.</div>
    `;

    parentElement.appendChild(container);
}