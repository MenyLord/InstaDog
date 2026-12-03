class Card {
  constructor(data, selector) {
    this._element = selector;
    this._data = data;
  }

  generateCard() {
    const template = document.querySelector(this._element);

    const card = template.content
      .querySelector(".card")
      .cloneNode(true);

    // Elementos de la publicación

    this._title = card.querySelector(".card_title");
    this._cardImage = card.querySelector(".card_image");
    this._cardDescription = card.querySelector(".card_description");
    this._cardButton = card.querySelector(".card_button");
    this._cardButtonDown = card.querySelector(".downvote");
    this._cardCounter = card.querySelector(".card_counter");

    // Información de la publicación

    this._title.textContent = this._data.title || "";
    this._cardDescription.textContent = this._data.description || "";

    // Imagen de la publicación

    this._cardImage.src = this._data.link || "";
    this._cardImage.alt = this._data.title || "";

    // Contador inicial

    this._cardCounter.textContent = "0";

    return card;
  }
}

export default Card;