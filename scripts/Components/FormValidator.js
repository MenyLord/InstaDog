class FormValidator {
  constructor(formSelector) {
    this._form = document.querySelector(formSelector);

    this._inputs = Array.from(
      this._form.querySelectorAll(".form__input")
    );

    this._submitButton = this._form.querySelector(".form_button");
  }

  // Mostrar mensaje de error

  _showInputError(input, message) {
    input.classList.add("form__input_error");

    const errorElement = document.getElementById(
      `${input.id}-error`
    );

    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.add("form__error_visible");
    }
  }

  // Ocultar mensaje de error

  _hideInputError(input) {
    input.classList.remove("form__input_error");

    const errorElement = document.getElementById(
      `${input.id}-error`
    );

    if (errorElement) {
      errorElement.textContent = "";
      errorElement.classList.remove("form__error_visible");
    }
  }

  // Validar rutas y URL de imágenes

  _isValidImage(value) {
    const localPath =
      /^\.?\/?images\/.+\.(jpg|jpeg|png|webp|gif)$/i;

    if (localPath.test(value)) {
      return true;
    }

    try {
      const url = new URL(value);

      return (
        url.protocol === "https:" ||
        url.protocol === "http:"
      );

    } catch {
      return false;
    }
  }

  // Validar cada campo

  _checkInputValidity(input) {
    const value = input.value.trim();

    input.setCustomValidity("");

    if (input.required && value === "") {
      input.setCustomValidity("Este campo es obligatorio.");

    } else if (
      value !== "" &&
      input.minLength > 0 &&
      value.length < input.minLength
    ) {
      input.setCustomValidity(
        `Escribe al menos ${input.minLength} caracteres.`
      );

    } else if (
      input.maxLength > 0 &&
      value.length > input.maxLength
    ) {
      input.setCustomValidity(
        `Escribe máximo ${input.maxLength} caracteres.`
      );

    } else if (
      input.name === "link" &&
      value !== "" &&
      !this._isValidImage(value)
    ) {
      input.setCustomValidity(
        "Ingresa una URL o ruta de imagen válida."
      );
    }

    if (!input.validity.valid) {
      this._showInputError(
        input,
        input.validationMessage
      );

      return false;

    } else {
      this._hideInputError(input);

      return true;
    }
  }

  // Validar todos los campos

  isValid() {
    const results = this._inputs.map((input) => {
      return this._checkInputValidity(input);
    });

    return results.every((result) => result === true);
  }

  // Habilitar o deshabilitar el botón

  _toggleButtonState() {
    const valid = this.isValid();

    this._submitButton.disabled = !valid;

    this._submitButton.classList.toggle(
      "form_button_disabled",
      !valid
    );
  }

  // Limpiar mensajes de validación

  resetValidation() {
    this._toggleButtonState();

    this._inputs.forEach((input) => {
      this._hideInputError(input);
    });
  }

  // Activar eventos de validación

  enableValidation() {
    this._inputs.forEach((input) => {
      input.addEventListener("input", () => {
        this._toggleButtonState();
      });
    });

    this.resetValidation();
  }
}

export default FormValidator;