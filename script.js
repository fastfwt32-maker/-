// كلمة السر (واحد)
const SECRET_PASSWORD = "واحد";

const loginContainer = document.getElementById('login-container');
const secretContainer = document.getElementById('secret-container');
const passwordInput = document.getElementById('password-input');
const loginButton = document.getElementById('login-button');
const errorMessage = document.getElementById('error-message');
const typingText = document.getElementById('typing-text');

const targetText = "انت بتتاخد يا محمد محمود اخده الماني 🥰";

loginButton.addEventListener('click', checkPassword);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

function checkPassword() {
    if (passwordInput.value === SECRET_PASSWORD) {
        loginContainer.classList.add('hidden');
        secretContainer.classList.remove('hidden');
        typeWriter();
    } else {
        errorMessage.textContent = 'غلط';
        passwordInput.style.borderColor = 'red';
        setTimeout(() => {
            errorMessage.textContent = '';
            passwordInput.style.borderColor = '#ff00ff';
        }, 1000);
    }
}

function typeWriter() {
    let i = 0;
    typingText.textContent = '';
    
    function typing() {
        if (i < targetText.length) {
            typingText.textContent += targetText.charAt(i);
            i++;
            setTimeout(typing, 150);
        }
    }
    
    typing();
}