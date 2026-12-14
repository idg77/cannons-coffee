// I declared a constant variable for the empty containter
const container = document.querySelector(".container");
container.style.display = "none";
// I declared a constant variable for the form
const form = document.getElementById("form");
const inquiryAnswer = [];

// Declared the function and transfer boilerplate code
function onSubmit(event) {
	event.preventDefault();
	const data = new FormData(form);
    const dataObj = Object.fromEntries(data.entries());
    inquiryAnswer.push(dataObj);
	form.reset();
	// 	Declared variables for each input, select and text area in the form
	let name = dataObj.name;
    let email = dataObj.email;
	let phonenumber = dataObj.phonenumber;
	let comments = dataObj.comments;
	let flavor = dataObj.flavor;
	let interest = dataObj.interest;
	
	// Declared a variable that contains a template literal for the paragraph content will show in the UI after form is submitted
	let sentence = `Thank you ${name}! We appreciate your interest in ${interest}. Your favorite coffee flavor is ${flavor} and your comments are ${comments}. We will soon contact you at ${email} or ${phonenumber}.`

	// Declared a variable that creates a new empty paragraph
	let messageParagraph = document.createElement("p");
	// 	Used dot notation and textContent to change the paragraph text value to the sentence variable
	messageParagraph.textContent = sentence;
	// 	Put the variable messageParagraph inside the container (messageParagrpah is now the child of the container)
    container.appendChild(messageParagraph);
    // Added a console log to display the array inthe console
    console.log(inquiryAnswer);
    // Hidded the form and displayed container paragrpah in the user interface
    form.style.display = "none";
	container.style.display = "block";
}
// Added an even listener to the form to call the function onSubmit when the form is submitted

form.addEventListener("submit", onSubmit);