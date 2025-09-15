function content() {
    const div = document.querySelector(`#content`);
    const heading = document.createElement(`h1`);
    const hero = document.createElement(`h4`);
    const img = document.createElement(`img`);

    heading.textContent = `That sandwich place`;
    hero.textContent = `The best sandwich you'll ever have. Nothing more, nothing less.`
    img.src = `https://californiaavocado.com/wp-content/uploads/2023/04/AvoBaconGrilledCheese_0011-scaled-e1682914545487.jpg`;

    div.appendChild(heading);
    div.appendChild(hero);
    div.appendChild(img);
}

export {content};