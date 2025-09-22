window.onload = () => {
    let formInputItems = document.getElementsByClassName('form__input')
    let form = document.getElementById('form')
    let checkbox = document.getElementById('terms-agree');
    let password = document.getElementById('Password');
    let repeatPassword = document.getElementById('repeatPassword');
    let username = document.getElementById('username');
    let fullName = document.getElementById('fullName');
    let popup = document.getElementById('popup');
    let mainContainer = document.getElementsByClassName('main-container')[0];
    let body = document.getElementsByTagName('body')[0];
    let repeatPasswordItem = document.getElementById('form__item-repeatPassword');
    let PasswordItem = document.getElementById('form__item-password')
    const removeItem = document.querySelectorAll('.remove');
    let loginButton = document.getElementsByClassName('form__login')[0];
    let leftTitle = document.getElementsByClassName('left__title');
    let button = document.getElementById('btn');

    fullName.onkeydown = (e) => {
        if (/[0-9]/.test(e.key)) {
            e.preventDefault()
        }
    };

    username.onkeydown = (e) => {
        if (/[.,]/.test(e.key)) {
            e.preventDefault()
        }
    }

    PasswordItem.addEventListener('click', (e) => {
        if (e.target.classList.contains('password-control')) {
            const passwordInput = password;
            if (passwordInput.getAttribute('type') === 'password') {
                passwordInput.setAttribute('type', 'text');
                e.target.style.backgroundImage = "url('../assets/images/free-icon-hide-2767146.png')";
            } else {
                passwordInput.setAttribute('type', 'password');
                e.target.style.backgroundImage = "url('../assets/images/free-icon-eye-158746.png')"
            }
            return false;
        }
    });

    repeatPasswordItem.addEventListener('click', (e) => {
        if (e.target.classList.contains('password-control')) {
            const passwordInput = repeatPassword;
            if (passwordInput.getAttribute('type') === 'password') {
                passwordInput.setAttribute('type', 'text');
                e.target.style.backgroundImage = "url('../assets/images/free-icon-hide-2767146.png')";
            } else {
                passwordInput.setAttribute('type', 'password');
                e.target.style.backgroundImage = "url('../assets/images/free-icon-eye-158746.png')"
            }
            return false;
        }
    });

    checkbox.onclick = (e) => {
        let isChecked = e.target.checked
        if (isChecked) {
            console.log('Согласен')
        } else {
            console.log('Не согласен')
        }
    };

    loginButton.onclick = (e) => {
        leftTitle.innerText = 'Log in to the system';
        button.innerText = 'Sign In';
        form.reset();
        removeElement(removeItem);
        loginButton.remove();
    }

    form.onsubmit = (e) => {
        if (button.innerText === 'Sign Up') {
            for (let i = 0; i < formInputItems.length; i++) {
                let formLabel = document.getElementsByClassName('form__label')[i];
                if (!formInputItems[i].value) {
                    if (i === 0) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    } else if (i === 1) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    } else if (i === 2) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    } else if (i === 3) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    } else {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    }
                }
            }
            if (password.value.length < 8 || repeatPassword.value.length < 8) {
                alert('Ошибка! Пароль меньше 8 символов.');
                return false;
            }
            if (formInputItems[3].value !== formInputItems[4].value) {
                alert('Ошибка! Пароли не совпадают.');
                return false
            }
            if (!checkbox.checked) {
                alert('Ошибка');
                return false
            }

            e.preventDefault()

            popup.style.display = "flex";
            if (popup.style.display === "flex") {
                body.classList.add('popup-open');
            }
            mainContainer.style.opacity = "20%";
            document.getElementById('popup__btn').onclick = (e) => {
                popup.style.display = "none";
                mainContainer.style.opacity = "100%";
                body.classList.remove('popup-open');
                leftTitle.innerText = 'Log in to the system';
                button.innerText = 'Sign In';
                form.reset();
                removeElement(removeItem);
                loginButton.remove()
            }
        }
        if (button.innerText === 'Sign In') {
            for (let i = 0; i < formInputItems.length; i++) {
                let formLabel = document.getElementsByClassName('form__label')[i];
                if (!formInputItems[i].value) {
                    if (i === 0) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    } else if (i === 1) {
                        alert('Заполните поле ' + formLabel.innerText);
                        return false;
                    }
                }
            }
            alert('Добро пожаловать, ' + username.value + '!')
            form.reset();
            e.preventDefault()
        }
    }


    function removeElement(list) {
        for (let i = 0; i < list.length; i++) {
            list[i].remove();
        }
    }
}