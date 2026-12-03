import Popup from "./Popup.js";

class PopupWithImage extends Popup {
  constructor(selector) {
    super(selector);

    this._image = this._element.querySelector(".popup_image");
    this._subtitle = this._element.querySelector(".popup_subtitle");
  }

  // Abrir imagen ampliada

  open(title, link) {
    this._image.src = link || "";
    this._image.alt = title || "";
    this._subtitle.textContent = title || "";

    super.open();
  }

  // Cerrar y limpiar imagen

  close() {
    super.close();

    this._image.src = "";
    this._image.alt = "";
    this._subtitle.textContent = "";
  }
}

export default PopupWithImage;