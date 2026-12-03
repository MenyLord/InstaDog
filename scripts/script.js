import PopupWithForm from "./Components/PopupWithForm.js";
import PopupWithImage from "./Components/PopupWithImage.js";
import UserInfo from "./Components/UserInfo.js";
import Card from "./Components/Card.js";
import Api from "./utilits/Api.js";
import Section from "./Components/Section.js";

// Conexión con la API

const api = new Api(
  "https://6af5c920f6270fa08d689ea5.mockapi.io/api/vi"
);

window.api = api;

// Elementos del DOM

const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".card_info_edit");

const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");

const userNameInp = document.querySelector("#name");
const userDescInp = document.querySelector("#description");

const editCardName = document.querySelector("#edit-card-name");
const editCardImage = document.querySelector("#edit-imagen");
const editCardDescription = document.querySelector(
  "#edit-card-description"
);

const container = document.querySelector(".card_container");

// Publicación seleccionada para editar

let selectedCard = null;

// Información del perfil

const userInfo = new UserInfo(".profile");

let currentUser = null;

// Cargar información del usuario desde MockAPI

async function loadUserInfo() {
  userInfoEdit.disabled = true;

  try {
    const user = await api.getUserInfo();

    currentUser = user;

    userInfo.setUserInfo({
      name: user.name,
      description: user.description
    });

    userInfoEdit.disabled = false;

    console.log("Perfil cargado correctamente");

  } catch (error) {
    console.error("Error al cargar el perfil:", error);

    alert("No se pudo cargar la información del perfil.");
  }
}

// Ventana para crear publicaciones

const popupCard = new PopupWithForm("#popup_card", async (data) => {
  try {
    const newCard = await api.createCard({
      ...data,
      likes: 0,
      createdAt: Math.floor(Date.now() / 1000)
    });

    container.prepend(renderCard(newCard));

    console.log("Publicación creada correctamente");

  } catch (error) {
    console.error("Error al crear la publicación:", error);

    alert("No se pudo crear la publicación.");

    throw error;
  }
});

popupCard.setEventListeners();

// Ventana para editar perfil

const popupUser = new PopupWithForm(
  "#popup_user",

  async (data) => {
    if (!currentUser) {
      throw new Error("El perfil todavía no está disponible.");
    }

    // Comprobar si existen cambios

    if (
      data.name === currentUser.name &&
      data.description === currentUser.description
    ) {
      console.log(
        "No se realizaron cambios. Petición cancelada."
      );

      return;
    }

    try {
      // Guardar cambios en MockAPI

      const updatedUser = await api.updateUserInfo(data);

      // Actualizar información almacenada

      currentUser = updatedUser;

      // Actualizar información en pantalla

      userInfo.setUserInfo({
        name: updatedUser.name,
        description: updatedUser.description
      });

      console.log("Perfil actualizado correctamente");

    } catch (error) {
      console.error("Error al actualizar el perfil:", error);

      alert("No se pudo guardar la información del perfil.");

      throw error;
    }
  }
);

popupUser.setEventListeners();

// Ventana para visualizar fotografías

const popupImage = new PopupWithImage("#popup_image");

popupImage.setEventListeners();

// Ventana para editar publicaciones

const popupEditCard = new PopupWithForm(
  "#popup_edit_card",

  async (data) => {
    const currentCard = selectedCard;

    if (!currentCard) {
      throw new Error("No hay una publicación seleccionada.");
    }

    // Evitar peticiones si no existen cambios

    if (
      data.title === currentCard.item.title &&
      data.link === currentCard.item.link &&
      data.description === currentCard.item.description
    ) {
      console.log(
        "La publicación no fue modificada. Petición cancelada."
      );

      selectedCard = null;

      return;
    }

    try {
      const updatedCard = await api.updateCard(
        currentCard.item.id,
        data
      );

      const newCardElement = renderCard(updatedCard);

      currentCard.element.replaceWith(newCardElement);

      selectedCard = null;

      console.log("Publicación actualizada correctamente");

    } catch (error) {
      console.error(
        "Error al actualizar la publicación:",
        error
      );

      alert("No se pudo actualizar la publicación.");

      throw error;
    }
  }
);

popupEditCard.setEventListeners();

// Generar publicación

function renderCard(item) {
  const card = new Card(item, "#card_template");

  const cardElement = card.generateCard();

  // Elementos individuales de cada publicación

  const cardCounter =
    cardElement.querySelector(".card_counter");

  const cardButton =
    cardElement.querySelector(".card_button");

  const cardButtonDown =
    cardElement.querySelector(".downvote");

  const heartIcon =
    cardButton.querySelector("svg");

  const cardImage =
    cardElement.querySelector(".card_image");

  const editButton =
    cardElement.querySelector(".card_edit");

  const deleteButton =
    cardElement.querySelector(".card_erase");

  let counter = Math.max(0, Number(item.likes) || 0);

  let isUpdating = false;

  // Abrir fotografía ampliada

  cardImage.addEventListener("click", () => {
    if (item.link) {
      popupImage.open(item.title, item.link);
    }
  });

  // Actualizar contador y corazón

  const updateLikes = () => {
    cardCounter.textContent = counter;

    if (heartIcon) {
      if (counter > 0) {
        heartIcon.style.fill = "#ed4956";
        heartIcon.style.color = "#ed4956";

      } else {
        heartIcon.style.fill = "none";
        heartIcon.style.color = "#262626";
      }
    }

    cardButtonDown.disabled = counter === 0 || isUpdating;
  };

  // Bloquear botones durante una petición

  const setButtonsDisabled = (disabled) => {
    cardButton.disabled = disabled;

    cardButtonDown.disabled =
      disabled || counter === 0;

    editButton.disabled = disabled;
    deleteButton.disabled = disabled;
  };

  // Guardar likes en MockAPI

  const saveLikes = async (newCounter) => {
    if (
      isUpdating ||
      newCounter < 0 ||
      newCounter === counter
    ) {
      return;
    }

    isUpdating = true;

    setButtonsDisabled(true);

    try {
      const updatedCard = await api.updateLikes(
        item.id,
        newCounter
      );

      counter = Number(updatedCard.likes) || 0;

      item.likes = counter;

      updateLikes();

      console.log("Likes actualizados correctamente");

    } catch (error) {
      console.error("Error al actualizar likes:", error);

      alert("No se pudieron actualizar los likes.");

    } finally {
      isUpdating = false;

      setButtonsDisabled(false);

      updateLikes();
    }
  };

  // Aumentar likes

  cardButton.addEventListener("click", () => {
    saveLikes(counter + 1);
  });

  // Disminuir likes

  cardButtonDown.addEventListener("click", () => {
    if (counter > 0) {
      saveLikes(counter - 1);
    }
  });

  // Mostrar likes almacenados en la API

  updateLikes();

  // Editar publicación

  editButton.addEventListener("click", () => {
    if (isUpdating) {
      return;
    }

    selectedCard = {
      item: item,
      element: cardElement
    };

    editCardName.value = item.title || "";

    editCardImage.value = item.link || "";

    editCardDescription.value =
      item.description || "";

    popupEditCard.open();
  });

  // Eliminar publicación

  deleteButton.addEventListener("click", async () => {
    if (isUpdating) {
      return;
    }

    const confirmar = confirm(
      "¿Estás seguro de que deseas eliminar esta publicación?"
    );

    if (!confirmar) {
      return;
    }

    isUpdating = true;

    setButtonsDisabled(true);

    try {
      await api.deleteCard(item.id);

      cardElement.remove();

      console.log("Publicación eliminada correctamente");

    } catch (error) {
      console.error(
        "Error al eliminar la publicación:",
        error
      );

      alert("No se pudo eliminar la publicación.");

    } finally {
      isUpdating = false;

      setButtonsDisabled(false);
    }
  });

  return cardElement;
}

// Cargar publicaciones

async function loadCards() {
  try {
    const cards = await api.getCards();

    container.innerHTML = "";

    const cardSection = new Section(
      {
        items: cards,

        renderer: (item) => {
          const cardElement = renderCard(item);

          cardSection.addItem(cardElement);
        },
      },

      ".card_container"
    );

    cardSection.renderItems();

  } catch (error) {
    console.error("Error al cargar las publicaciones:", error);

    throw error;

  } finally {
    console.log("Petición de la API finalizada");
  }
}

// Cargar perfil y publicaciones al iniciar la página

loadUserInfo();

loadCards().catch(() => {});

// Abrir ventana para editar perfil

userInfoEdit.addEventListener("click", () => {
  if (!currentUser) {
    return;
  }

  userNameInp.value = userInfoName.textContent.trim();

  userDescInp.value =
    userInfoDescription.textContent.trim();

  popupUser.open();
});

// Abrir ventana para crear publicación

cardInfoEdit.addEventListener("click", () => {
  popupCard.open();
});