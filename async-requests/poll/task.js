const title = document.getElementById("poll__title");
const answerContainer = document.getElementById("poll__answers");

const url = 'https://students.netoservices.ru/nestjs-backend/poll';

fetch(url, {
    method: 'GET',
    }).then((data) => {
        return data.json();
    }).then((info) => {
        const answerInfo = info.data;
        title.textContent = answerInfo.title;

        answerInfo.answers.forEach(answer => {
            const button = document.createElement('button');
            button.className = 'poll__answer';
            button.textContent = answer;
            button.style.margin = '5px';

            button.addEventListener('click', () => {
                alert('Спасибо, ваш голос засчитан!');
            });

        answerContainer.appendChild(button);

    });
});