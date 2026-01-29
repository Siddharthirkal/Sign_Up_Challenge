const emailInput = document.getElementById("Email");
const passwordInput = document.getElementById("password");
const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");
const successMsg = document.getElementById("successMsg");

function validateEmail(){
    const email = emailInput.value;

    if(email.length >3 && email.includes("@") && email.includes(".")){
        emailMsg.style.display = "none";
        return true;
    }
    else{
        emailMsg.style.display = "block";
        return false;
    }
}

function validatePassword(){
    const password = passwordInput.value;

    if(password.length > 8){
        passwordMsg.style.display = "none";
        return true;
    }
    else{
        passwordMsg.style.display="block";
        return false;
    }
}

emailInput.addEventListener("input", ()=>{
    checkAllVaild();
});

passwordInput.addEventListener("input", () =>{
    checkAllVaild();
});

function checkAllVaild(){
    if(validateEmail() && validatePassword()){
        successMsg.textContent = 'All good to go ';
    }
    else{
        successMsg.textContent = "";
    }
}

document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if(validateEmail() && validatePassword()){
        const confirmSubmit = confirm("Do you want to submit the form?");

        if(confirmSubmit){
            alert("successful signup");
        }
        else{
            location.reload();
        }
    }
});