document.addEventListener("DOMContentLoaded", function() {
    
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", function() {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
            navbar.style.padding = "10px 0";
            navbar.style.transition = "all 0.5s ease";
        } else {
            navbar.style.backgroundColor = "transparent";
            navbar.style.padding = "20px 0";
        }
    });

    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => {
        section.classList.add("fade-in");
        observer.observe(section);
    });

    let currentOfferIndex = 0;
    const offerItems = document.querySelectorAll("#offers .offers-items > div");
    
    if (offerItems.length > 0) {
        setInterval(() => {
            offerItems.forEach(item => item.style.opacity = "0.5");
            currentOfferIndex = (currentOfferIndex + 1) % offerItems.length;
            offerItems[currentOfferIndex].style.opacity = "1";
            offerItems[currentOfferIndex].style.transform = "scale(1.05)";
            setTimeout(() => {
                offerItems[currentOfferIndex].style.transform = "scale(1)";
            }, 500);
        }, 5000);
    }

    const createQuickReservationButton = () => {
        const button = document.createElement("div");
        button.classList.add("quick-reservation");
        button.innerHTML = '<i class="fa-solid fa-calendar-check"></i> Réserver';
        button.addEventListener("click", () => {
            window.location.href = "reservation.html";
        });
        document.body.appendChild(button);
    };
    
    createQuickReservationButton();

    const contactForm = document.querySelector("#contact form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const nameInput = document.getElementById("Name");
            const emailInput = document.getElementById("email");
            const messageInput = document.getElementById("Message");
            
            if (nameInput.value.trim() === "" || emailInput.value.trim() === "" || messageInput.value.trim() === "") {
                showNotification("Veuillez remplir tous les champs", "error");
                return;
            }
            
            const submitButton = contactForm.querySelector("button[type='submit']");
            const originalText = submitButton.textContent;
            submitButton.textContent = "Envoi en cours...";
            submitButton.disabled = true;
            
            setTimeout(() => {
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                showNotification("Message envoyé avec succès!", "success");
            }, 1500);
        });
    }

    function showNotification(message, type) {
        const notification = document.createElement("div");
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add("show");
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove("show");
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    const prices = document.querySelectorAll(".primary-text");
    prices.forEach(price => {
        price.addEventListener("mouseenter", function() {
            this.style.transform = "scale(1.2)";
            this.style.transition = "transform 0.3s ease";
        });
        
        price.addEventListener("mouseleave", function() {
            this.style.transform = "scale(1)";
        });
    });

    const createDarkModeToggle = () => {
        const toggle = document.createElement("div");
        toggle.classList.add("dark-mode-toggle");
        toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        toggle.addEventListener("click", toggleDarkMode);
        document.body.appendChild(toggle);
    };
    
    function toggleDarkMode() {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
        
        const icon = document.querySelector(".dark-mode-toggle i");
        if (document.body.classList.contains("dark-mode")) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        } else {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        }
    }
    
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark-mode");
        setTimeout(() => {
            const icon = document.querySelector(".dark-mode-toggle i");
            if (icon) {
                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");
            }
        }, 100);
    }
    
    createDarkModeToggle();

    const addCustomStyles = () => {
        const styleTag = document.createElement("style");
        styleTag.textContent = `
            .fade-in {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 1s ease, transform 1s ease;
            }
            
            .fade-in.visible {
                opacity: 1;
                transform: translateY(0);
            }
            
            .notification {
                position: fixed;
                bottom: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 5px;
                color: white;
                font-weight: bold;
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.3s ease, transform 0.3s ease;
                z-index: 1000;
            }
            
            .notification.show {
                opacity: 1;
                transform: translateY(0);
            }
            
            .notification.success {
                background-color: #4CAF50;
            }
            
            .notification.error {
                background-color: #F44336;
            }
            
            .quick-reservation {
                position: fixed;
                bottom: 30px;
                right: 30px;
                background-color: goldenrod;
                color: white;
                padding: 15px 20px;
                border-radius: 50px;
                cursor: pointer;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                z-index: 100;
                font-weight: bold;
                transition: all 0.3s ease;
            }
            
            .quick-reservation:hover {
                background-color: #383848;
                transform: scale(1.05);
            }
            
            .dark-mode-toggle {
                position: fixed;
                top: 30px;
                right: 30px;
                background-color: rgba(0,0,0,0.5);
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                z-index: 1000;
                transition: all 0.3s ease;
            }
            
            .dark-mode-toggle:hover {
                background-color: rgba(0,0,0,0.8);
                transform: rotate(30deg);
            }
            
            body.dark-mode {
                background-color: #121212 !important;
                color: #f1f1f1 !important;
            }
            
            body.dark-mode #about,
            body.dark-mode #menu,
            body.dark-mode #daytime,
            body.dark-mode #contact {
                background-color: #1e1e1e !important;
            }
            
            body.dark-mode #about h2,
            body.dark-mode #menu h2,
            body.dark-mode #daytime h3,
            body.dark-mode #menu .menu-items .menu-item h3,
            body.dark-mode #contact .contact-content .contact-info h3 {
                color: #f1f1f1 !important;
            }
            
            body.dark-mode #about p,
            body.dark-mode #menu p,
            body.dark-mode #daytime p,
            body.dark-mode #contact p {
                color: #bbbbbb !important;
            }
        `;
        document.head.appendChild(styleTag);
    };
    
    addCustomStyles();
});

if (document.querySelector(".reservation-form")) {
    const reservationForm = document.querySelector(".reservation-form");
    
    reservationForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const guests = document.getElementById("guests").value;
        
        if (!name || !email || !phone || !date || !time || !guests) {
            alert("Veuillez remplir tous les champs");
            return;
        }
        
        const selectedDate = new Date(date + "T" + time);
        const now = new Date();
        
        if (selectedDate <= now) {
            alert("Veuillez sélectionner une date et une heure dans le futur");
            return;
        }
        
        const submitButton = reservationForm.querySelector("button[type='submit']");
        const originalText = submitButton.textContent;
        submitButton.textContent = "Traitement en cours...";
        submitButton.disabled = true;
        
        setTimeout(() => {
            reservationForm.innerHTML = `
                <h2>Réservation confirmée!</h2>
                <div style="text-align: center; padding: 20px;">
                    <p>Merci ${name} pour votre réservation.</p>
                    <p>Date: ${new Date(date).toLocaleDateString('fr-FR')}</p>
                    <p>Heure: ${time}</p>
                    <p>Nombre de personnes: ${guests}</p>
                    <p>Un email de confirmation a été envoyé à ${email}</p>
                    <button onclick="window.location.href='index.html'" style="margin-top: 20px; background-color: #f76c6c; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Retour à l'accueil</button>
                </div>
            `;
        }, 2000);
    });
}

  