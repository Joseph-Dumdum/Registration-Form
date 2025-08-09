function validate(){
    let firstName = document.getElementById("fname").value;
    let lastName = document.getElementById("lname").value;
    let emailAddress = document.getElementById("email").value;
    let password = document.getElementById("pass").value;
    let phoneNumber = document.getElementById("number").value;
    let male = document.getElementById("male");
    let female = document.getElementById("female");
    
    const input = [
      [firstName, document.getElementById("fname"),"First Name"],
      [lastName, document.getElementById("lname"),"Last Name"],
      [emailAddress, document.getElementById("email"),"Email Address"],
      [password, document.getElementById("pass"),"Password"],
      [phoneNumber, document.getElementById("number"),"Phone Number"],
    ];

    let gender = "";

    if (male.checked) {
      gender = "Male";
    } else if (female.checked) {
      gender = "Female";
    }

    input.forEach(([value, element, type]) => {
      inputCheck(value, element, type);
    });

    console.log("Name: " + firstName + lastName + " Email: " + emailAddress + " Password: " + password + " Gender " + gender);
}

// ======================================================
function inputCheck(value, element, type){
  if (value === ""){
    element.setAttribute("placeholder", "Please Input " + type);
    element.classList.add("input-error");
  } else {
    element.classList.remove("input-error");
  }
}

// ======================================================
function removeClassOnBlur(event) {
  event.target.classList.remove('input-error');
}

const inputs = document.querySelectorAll('input');

inputs.forEach(input => {
  input.addEventListener('blur', removeClassOnBlur);
});
