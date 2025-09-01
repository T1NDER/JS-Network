const form = document.getElementById("form");
const progress = document.getElementById("progress");
const fileInput = document.getElementById("file");

const url = 'https://students.netoservices.ru/nestjs-backend/upload';

form.addEventListener("submit", function(event) {
    event.preventDefault();

    progress.value = 0;

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', function(event) {
        if(event.lengthComputable) {

            const percentComplete = event.loaded / event.total;
            progress.value = percentComplete;
        }
    });

    xhr.open('POST', url);
    xhr.send(formData);
});