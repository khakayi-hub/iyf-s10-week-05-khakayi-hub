// getElementById - returns single element
const header = document.getElementById("main-header");
console.log("getElementById:", header);

// getElementsByClassName - returns HTMLCollection (live)
const contents = document.getElementsByClassName("content");
console.log("getElementsByClassName:", contents);

// getElementsByTagName - returns HTMLCollection (live)
const paragraphs = document.getElementsByTagName("p");
console.log("getElementsByTagName:", paragraphs);

// querySelector - returns first match
const firstLink = document.querySelector(".nav-link");
console.log("querySelector:", firstLink);

// querySelectorAll - returns NodeList (static)
const allLinks = document.querySelectorAll(".nav-link");
console.log("querySelectorAll:", allLinks);

// Practice: Select these elements
// 1. The h1 element
const heading = document.querySelector("h1");
console.log(heading);

// 2. All elements with class "content"
const allContent = document.getElementsByClassName("content");
console.log(allContent);

// (alternative)
// const allContent = document.querySelectorAll(".content");

// 3. The form with id "contact-form"
const form = document.getElementById("contact-form");
console.log(form);

// 4. The email input
const emailInput = document.querySelector('input[type="email"]');
console.log(emailInput);

// (alternative if it has id)
// const emailInput = document.getElementById("email");

// 5. All list items in the nav
const navItems = document.querySelectorAll("nav li");
console.log(navItems);

// 6. The first .nav-link
const firstNavLink = document.querySelector(".nav-link");
console.log(firstNavLink);

// 7. The last paragraph
const lastParagraph = document.querySelector("p:last-of-type");
console.log(lastParagraph);

//DOM Navigation
const nav = document.querySelector("nav");

// Parent
console.log(nav.parentElement);          // header

// Children
console.log(nav.children);               // HTMLCollection
console.log(nav.firstElementChild);      // ul
console.log(nav.lastElementChild);       // ul

// Siblings
const article = document.querySelector("article");
console.log(article.nextElementSibling);     // section
console.log(article.previousElementSibling); // null

// Descendants
const navLinks = nav.querySelectorAll("a");  // all links inside nav

//Practice Task
// 1. Select the header, then navigate to the nav inside it
const header = document.querySelector("header");
const nav = header.querySelector("nav");
console.log(nav);

// 2. Select the first nav-link, then get its parent li
const firstNavLink = document.querySelector(".nav-link");
const parentLi = firstNavLink.parentElement;
console.log(parentLi);

// 3. Select the article, then get its next sibling (section)
const article = document.querySelector("article");
const nextSection = article.nextElementSibling;
console.log(nextSection);

// 4. Select the ul, then get all its child li elements
const ul = document.querySelector("ul");
const listItems = ul.children; // HTMLCollection
console.log(listItems);

// (alternative)
// const listItems = ul.querySelectorAll("li");

// 5. Start from the footer and navigate up to the body
const footer = document.querySelector("footer");
const body = footer.parentElement;
console.log(body);

//Modifying content 
//Exercise 1
const h1 = document.querySelector("h1");

// Reading text
console.log(h1.textContent);     // Includes ALL text (even hidden)
console.log(h1.innerText);       // Only visible text (respects CSS)

// Modifying text
h1.textContent = "New Title";

//Exercise 2
const article = document.querySelector("article");

// Reading HTML
console.log(article.innerHTML);

// Modifying HTML (careful with security!)
article.innerHTML = `
    <h2>Updated Article</h2>
    <p>This is new content.</p>
`;

// Safer: textContent (escapes HTML)
const userInput = "<script>alert('hack!')</script>";
article.textContent = userInput;  // Displays as text, not executed

//Exercise 3
const link = document.querySelector(".nav-link");

// Get attribute
console.log(link.getAttribute("href"));
console.log(link.href);  // Property access

// Set attribute
link.setAttribute("href", "https://example.com");
link.href = "https://example.com";  // Same result

// Check attribute
console.log(link.hasAttribute("target"));

// Remove attribute
link.removeAttribute("target");

// Data attributes
// <element data-id="123" data-category="tech">
const element = document.querySelector("[data-id]");
console.log(element.dataset.id);        // "123"
console.log(element.dataset.category);  // "tech"
element.dataset.newAttr = "value";      // Creates data-new-attr

//Exercise 4
const container = document.querySelector(".container");

// Inline styles
container.style.backgroundColor = "#f0f0f0";
container.style.padding = "30px";
container.style.borderRadius = "8px";

// Multiple styles (use classes instead when possible!)
Object.assign(container.style, {
    backgroundColor: "#333",
    color: "white",
    padding: "20px"
});

//Exercise 1:Creatingg Elements
const article = document.querySelector("article");
const firstParagraph = article.querySelector("p");

const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph!";
newParagraph.className = "content highlight";

// Clone it
const clone1 = newParagraph.cloneNode(true);
const clone2 = newParagraph.cloneNode(true);

// Insert in different places
article.append(newParagraph);        // original
article.prepend(clone1);             // copy
firstParagraph.after(clone2);        // another copy

//Exercise 2:Removing Elements
// Remove an element
const footer = document.querySelector("footer");
footer.remove();

// Remove child
const nav = document.querySelector("nav");
const lastLink = nav.querySelector("li:last-child");
lastLink.parentElement.removeChild(lastLink);

// Clear all children
article.innerHTML = "";  // Simple but rebuilds DOM
// OR
while (article.firstChild) {
    article.removeChild(article.firstChild);
}

//EXercise 3:Cloning elements
const navItem = document.querySelector(".nav-link").parentElement;
const clone = navItem.cloneNode(true);  // deep clone

clone.querySelector("a").textContent = "New Link";

document.querySelector(".nav-list").appendChild(clone);

//
function addNavItem(text, href) {
    // 1. Create elements
    const li = document.createElement("li");
    const link = document.createElement("a");

    // 2. Add classes & attributes
    link.classList.add("nav-link");
    link.href = href;
    link.textContent = text;

    // 3. Build structure
    li.append(link);

    // 4. Add to nav list
    const navList = document.querySelector(".nav-list");
    navList.append(li);
}

// Example usage
addNavItem("Blog", "/blog");
addNavItem("Portfolio", "/portfolio");

//Event listeners
//Exercise 1:Basic events
const button = document.createElement("button");
button.textContent = "Click Me";
document.body.appendChild(button);
button.addEventListener("click", function() {
    console.log("Button clicked!");
});

button.addEventListener("click", () => {
    console.log("Clicked again!");
});
function handleClick() {
    console.log("Handled!");
}
button.addEventListener("click", handleClick);
button.removeEventListener("click", handleClick);

//Exercise 2:Event types
element.addEventListener("click", handler);
element.addEventListener("dblclick", handler);
element.addEventListener("mouseenter", handler);
element.addEventListener("mouseleave", handler);
element.addEventListener("mousemove", handler);
input.addEventListener("keydown", handler);
input.addEventListener("keyup", handler);
form.addEventListener("submit", handler);
input.addEventListener("focus", handler);
input.addEventListener("blur", handler);
input.addEventListener("input", handler);
input.addEventListener("change", handler);
window.addEventListener("load", handler);
window.addEventListener("resize", handler);
window.addEventListener("scroll", handler);

//Build a click counter
const counterDisplay = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

// Update display function
function updateDisplay() {
    counterDisplay.textContent = count;
}

// Increase
increaseBtn.addEventListener("click", () => {
    count++;
    updateDisplay();
});

// Decrease (no going below 0)
decreaseBtn.addEventListener("click", () => {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Reset
resetBtn.addEventListener("click", () => {
    count = 0;
    updateDisplay();
});

//Using event properties
document.addEventListener("click", function(event) {
    // The element that was clicked
    console.log("Target:", event.target);
    
    // The element the listener is attached to
    console.log("Current Target:", event.currentTarget);
    
    // Event type
    console.log("Type:", event.type);
    
    // Mouse position
    console.log("Position:", event.clientX, event.clientY);
    
    // Prevent default behavior
    event.preventDefault();
    
    // Stop propagation (bubbling)
    event.stopPropagation();
});

// Keyboard events
document.addEventListener("keydown", function(event) {
    console.log("Key:", event.key);       // "a", "Enter", "Escape"
    console.log("Code:", event.code);     // "KeyA", "Enter", "Escape"
    console.log("Shift:", event.shiftKey);
    console.log("Ctrl:", event.ctrlKey);
    console.log("Alt:", event.altKey);
});

//Keyboard shortcuts
const form = document.getElementById("myForm");

// Ctrl+S → Show "Saved!" and prevent browser save dialog
document.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key.toLowerCase() === "s") {
        event.preventDefault();
        alert("Saved!");
    }
});

//Exercise 1:Event Delegation
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");

// 1. Add new task
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (text === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${text}</span>
        <button class="delete">Delete</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
});

//One event listener delegation
taskList.addEventListener("click", (event) => {
    const target = event.target;

    // 1. Delete button clicked
    if (target.classList.contains("delete")) {
        target.parentElement.remove();
    }

    // 2. Task text clicked → toggle completed
    if (target.classList.contains("task-text")) {
        target.parentElement.classList.toggle("completed");
    }
});