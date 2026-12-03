var search = document.getElementById("searchInput");

if (search) {

    search.addEventListener("keyup", function () {

        var cards = document.getElementsByClassName("destination-card");

        var word = search.value.toLowerCase();

        for (var i = 0; i < cards.length; i++) {

            var name = cards[i].getAttribute("data-name");

            if (name.includes(word)) {
                cards[i].style.display = "block";
            } else {
                cards[i].style.display = "none";
            }

        }

    });

}


var filters = document.querySelectorAll(".filters button");

var pictures = document.getElementsByClassName("gallery-item");

for (var i = 0; i < filters.length; i++) {

    filters[i].addEventListener("click", function () {

        var choice = this.getAttribute("data-filter");

        for (var j = 0; j < pictures.length; j++) {

            var category = pictures[j].getAttribute("data-category");

            if (choice == "all" || choice == category) {
                pictures[j].style.display = "block";
            } else {
                pictures[j].style.display = "none";
            }

        }

    });

}


function showImage(image) {

    document.getElementById("bigPhoto").src = image;

    document.getElementById("photoBox").style.display = "block";

}


function closeImage() {

    document.getElementById("photoBox").style.display = "none";

}


var darkButton = document.getElementById("darkMode");

if (darkButton) {

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            darkButton.innerHTML = "Light Mode";

        } else {

            darkButton.innerHTML = "Dark Mode";

        }

    });

}


var contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        document.getElementById("contactResult").innerHTML =
        "Thank you. Your message has been received.";

        contactForm.reset();

    });

}


var bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        document.getElementById("bookingResult").innerHTML =
        "Thank you. Your booking request has been received.";

        bookingForm.reset();

    });

}