const btn = document.querySelector('#button');
const ul = document.querySelector('#ul');

btn.addEventListener('click', async () => {

    ul.innerHTML = '';

    let promises = [];

    for (let i = 0; i < 10; i++) {
        promises.push(
            fetch("https://flynn.boolean.careers/exercises/api/random/mail")
                .then(res => res.json())
        );
    }

    const results = await Promise.all(promises);

    let html = '';

    results.forEach(rec => {
        html += `<li class="list-group-item">${rec.response}</li>`;
    });

    ul.innerHTML = html;
});