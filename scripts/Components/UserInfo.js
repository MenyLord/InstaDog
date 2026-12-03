class UserInfo {
    constructor(selector){
        this._selector = selector;
        this._element = document.querySelector(this._selector);
        this._UserInfoName = this._element.querySelector(".profile_name");
        this._UserInfoDescription = this._element.querySelector(".profile_description");
    }

    setUserInfo({name, description}) {
        this._UserInfoName.textContent = name;
        this._UserInfoDescription.textContent = description;
    }

    getUserInfo() {
        const name = this._UserInfoName.textContent;
        const description = this._UserInfoDescription.textContent;

        return{name, description}
        
    }
}

export default UserInfo;