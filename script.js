function greeting() {
    return `welcome to the LaVilla PTSA website!`;
}

console.log(greeting());

// Tell the browser that JavaScript is enabled
document.documentElement.classList.add("js-enabled");

// Find the Menu button and navigation
const toggle = document.querySelector("#navToggle");
const nav = document.querySelector("#mainNav");

// Open or close the navigation when Menu is clicked
if (toggle && nav) {
    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
});
}

// Set up the carousels
const carousels = document.querySelectorAll(
    "#carousel-right, #carousel-left"
);

carousels.forEach(function (carousel) {
    const items = carousel.querySelectorAll("li");
    const previousButton = carousel.querySelector(".previous");
    const nextButton = carousel.querySelector(".next");
    let currentIndex = 0;

    //Next arrow
    if (nextButton) {
        nextButton.addEventListener("click", function () {
            showSlide(currentIndex +1);

        });
    }

    if (items.length === 0) {
        return;
    }

    function showSlide(index) {
        items[currentIndex].classList.remove("active");

        currentIndex = (index + items.length) %
    items.length;
    
    items[currentIndex].classList.add("active");
    }
    //Previous arrow
    if (previousButton) {
        previousButton.addEventListener("click", function (){
        showSlide(currentIndex - 1);
});
    //Automatic slide change every 4 seconds
    setInterval(function () {
        showSlide(currentIndex + 1);

}, 4000);
};
}
)

// Handle the Join PTSA practice form
const joinForm = document.querySelector(".join-form");

if (joinForm) {
    joinForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const successMessage = document.querySelector("#form-success");
        const errorMessage = document.querySelector("#form-error");

        successMessage.textContent = "";
        errorMessage.textContent = "";

        const formData = new FormData(joinForm);

        try {
            const response = await fetch(joinForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                successMessage.textContent =
                    "Your practice form was submitted successfully. No PTSA membership was created.";

                joinForm.reset();
            } else {
                errorMessage.textContent =
                    "There was a problem submitting the practice form. Please try again.";
            }
        } catch (error) {
            errorMessage.textContent =
                "Unable to submit the form. Please check your internet connection and try again.";
        }
    });
}