// Display the current year in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Close the mobile menu after selecting a section.
const menuLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        const menu = bootstrap.Collapse.getInstance(navbarMenu);

        if (menu) {
            menu.hide();
        }
    });
});

// Send the contact form details through the visitor's email application.
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value;
    const email = document.getElementById("visitorEmail").value;
    const message = document.getElementById("visitorMessage").value;

    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\nMessage: " + message
    );

    window.location.href = "mailto:ashrehman729@gmail.com?subject=" + subject + "&body=" + body;
});
