class Api {
  constructor(baseURL) {
    this._baseURL = baseURL;
  }

  // Verificar respuesta de la API

  _checkResponse(res) {
    if (!res.ok) {
      return Promise.reject(`Error: ${res.status}`);
    }

    if (res.status === 204) {
      return null;
    }

    return res.json();
  }

  // Obtener información del usuario - GET

  getUserInfo() {
    return fetch(`${this._baseURL}/users/1`)
      .then((res) => this._checkResponse(res));
  }

  // Actualizar información del usuario - PUT

  updateUserInfo(data) {
    return fetch(`${this._baseURL}/users/1`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    })
      .then((res) => this._checkResponse(res));
  }

  // Obtener publicaciones - GET

  getCards() {
    return fetch(`${this._baseURL}/cards`)
      .then((res) => this._checkResponse(res));
  }

  // Crear nueva publicación - POST

  createCard(data) {
    return fetch(`${this._baseURL}/cards`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    })
      .then((res) => this._checkResponse(res));
  }

  // Actualizar publicación - PUT

  updateCard(id, data) {
    return fetch(`${this._baseURL}/cards/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    })
      .then((res) => this._checkResponse(res));
  }

  // Actualizar cantidad de likes

  updateLikes(id, likes) {
    return this.updateCard(id, { likes });
  }

  // Eliminar publicación - DELETE

  deleteCard(id) {
    return fetch(`${this._baseURL}/cards/${id}`, {
      method: "DELETE",
    })
      .then((res) => this._checkResponse(res));
  }
}

export default Api;