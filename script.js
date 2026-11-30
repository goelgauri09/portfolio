
function showInfo() {
    document.getElementById("info").innerHTML =
    "I enjoy learning new technologies and creating websites.";
}

document.getElementById("myForm").onsubmit = function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        document.getElementById("result").innerHTML =
        "Please fill all the fields.";
    }

    else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        document.getElementById("result").innerHTML =
        "Please enter a valid email.";
    }

    else {
        document.getElementById("result").innerHTML =
        "Form submitted successfully!";

        document.getElementById("myForm").reset();
    }
};
