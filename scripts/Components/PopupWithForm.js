import Popup from "./Popup.js";
import FormValidator from "./FormValidator.js";

class PopupWithForm extends Popup {
  constructor(selector, handleSubmit) {
    super(selector);

    this._handleSubmit = handleSubmit;
    this._form = this._element.querySelector(".form");
    this._inputs = this._element.querySelectorAll(".form__input");
    this._submitButton = this._form.querySelector(".form_button");

    // Crear instancia del validador

    this._validator = new FormValidator(`#${this._form.id}`);

    this._isSubmitting = false;
  }

  // Obtener los valores del formulario

  getInputValues() {
    const values = {};

    this._inputs.forEach((input) => {
      values[input.name] = input.value.trim();
    });

    return values;
  }

  // Abrir ventana y restablecer validaciones

  open() {
    this._validator.resetValidation();

    super.open();
  }

  // Eventos del formulario

  setEventListeners() {
    super.setEventListeners();

    // Activar validaciones

    this._validator.enableValidation();

    this._form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Evitar envíos duplicados

      if (this._isSubmitting) {
        return;
      }

      // Validar antes de realizar una petición

      if (!this._validator.isValid()) {
        this._submitButton.disabled = true;

        console.log("Formulario inválido. Envío cancelado.");

        return;
      }

      const values = this.getInputValues();

      // Guardar texto original del botón

      const originalText = this._submitButton.textContent;

      this._isSubmitting = true;
      this._submitButton.disabled = true;
      this._submitButton.textContent = "Guardando...";

      try {
        await this._handleSubmit(values);

        this.close();

      } catch (error) {
        console.error("Error al guardar los datos:", error);

      } finally {
        this._isSubmitting = false;
        this._submitButton.textContent = originalText;

        this._submitButton.disabled = !this._validator.isValid();
      }
    });
  }

  // Cerrar ventana y limpiar formulario

  close() {
    super.close();

    this._form.reset();

    this._validator.resetValidation();
  }
}

export default PopupWithForm;