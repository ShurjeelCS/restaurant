function content() {
    const div = document.querySelector(`#content`);
    const heading = document.createElement(`h1`);
    const hero = document.createElement(`h4`);
    const img = document.createElement(`img`);

    hero.style.whiteSpace = `pre-line`;
    heading.textContent = `That sandwich place`;
    hero.textContent = `The best sandwich you'll ever have.\nNothing more, nothing less.`
    img.src = `https://static.vecteezy.com/system/resources/previews/043/622/451/non_2x/sandwich-on-isolated-background-png.png`;

    div.appendChild(heading);
    div.appendChild(hero);
    div.appendChild(img);
}

export {content};