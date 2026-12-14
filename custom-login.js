// A constant variable was declared for the empty containter
const containerlogin = document.querySelector(".containerlogin");
//The container was hidden ehen form is present in the page
containerlogin.style.display = "none";
// A constant variable for the form was declared using form id
const form = document.getElementById("formlogin");
// A constant that stores an array with user responses was created 
const loginAnswer = [];

// Declared the function and transfer boilerplate code
function onSubmit(event) {
	event.preventDefault();
	const data = new FormData(form);
    const dataObj = Object.fromEntries(data.entries());
    loginAnswer.push(dataObj);
	form.reset();
	// 	Declared variables for each input in the form
	let name = dataObj.name;
    let email = dataObj.email;
	let password = dataObj.password;
	
// Declared a variable that contains a template literal for the paragraph content will show in the UI after form is submitted
	let sentence = `Welcome, ${name}! You are logged in!`

// Declared a variable that creates a new empty paragraph
	let messageParagraph = document.createElement("p");
// 	Used dot notation and textContent to change the paragraph text value to the sentence variable
	messageParagraph.textContent = sentence;
// 	Put the variable techParagraph inside the container (techParagrpah is now the child of the container)
    containerlogin.appendChild(messageParagraph);
// Added console log to show the form array information
    console.log(loginAnswer);
//Hidded the form and make the container to show in the user interface
    form.style.display = "none";
	containerlogin.style.display = "block";
}
// Added an even listener to the form to call the function onSubmit when the form is submitted

form.addEventListener("submit", onSubmit);