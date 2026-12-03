class Popup {
  constructor(selector) {
    this._selector = selector;
    this._element = document.querySelector(selector);

    this._popupClose = this._element.querySelector(".popup_close");
    this._popupContent = this._element.querySelector(".popup_content");
    this._buttonClose = this._element.querySelector(".popup_close");
    this._popupTitle = this._element.querySelector(".popup_tittle");

    this._handleEscClose = this._handleEscClose.bind(this);
  }

  // Abrir ventana

  open() {
    this._element.classList.add("popup_open");

    document.addEventListener("keydown", this._handleEscClose);
  }

  // Cerrar ventana

  close() {
    this._element.classList.remove("popup_open");

    document.removeEventListener("keydown", this._handleEscClose);
  }

  // Cerrar con la tecla Escape

  _handleEscClose(event) {
    if (event.key === "Escape") {
      this.close();
    }
  }

  // Eventos de la ventana

  setEventListeners() {

    // Cerrar con el botón X

    this._buttonClose.addEventListener("click", () => {
      this.close();
    });

    // Cerrar al hacer clic fuera de la ventana

    this._element.addEventListener("click", (event) => {
      if (event.target === this._element) {
        this.close();
      }
    });
  }
}

export default Popup;