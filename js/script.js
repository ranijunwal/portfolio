/* ==============================================================
   SCRIPT.JS  -  the behaviour of the portfolio
   Features in this file:
   1.  Mobile navigation menu
   2.  Smooth scrolling
   3.  Highlight the current section in the menu
   4.  Header shadow + back-to-top button
   5.  Dark / light mode toggle
   6.  Typing animation
   7.  Scroll reveal animation
   8.  Interactive project cards
   9.  Contact form check
   10. Footer year
   ============================================================== */

/* Wait until the whole HTML page is loaded before running our code */
document.addEventListener("DOMContentLoaded", function () {

  /* ------------------------------------------------------------
     First, find the HTML elements we want to control.
     document.getElementById("x") finds the element with id="x".
     ------------------------------------------------------------ */
  var header = document.getElementById("header");
  var menuToggle = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");
  var themeToggle = document.getElementById("themeToggle");
  var backToTop = document.getElementById("backToTop");
  var typingText = document.getElementById("typingText");
  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  /* querySelectorAll finds ALL elements that match (it returns a list) */
  var scrollLinks = document.querySelectorAll(".nav-link-scroll");
  var menuLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section");
  var revealItems = document.querySelectorAll(".reveal");
  var projectCards = document.querySelectorAll(".project-card");


  /* ============================================================
     1. MOBILE NAVIGATION MENU
     Clicking the hamburger opens or closes the menu.
     ============================================================ */
  menuToggle.addEventListener("click", function () {
    /* classList.toggle adds the class if missing, removes it if present */
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open");
  });

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
  }


  /* ============================================================
     2. SMOOTH SCROLLING
     When a menu link or button is clicked, scroll smoothly
     to the matching section instead of jumping.
     ============================================================ */
  scrollLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();                       /* stop the sudden jump */

      var targetId = link.getAttribute("href");     /* example: "#about" */
      var targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      closeMobileMenu();                            /* close the menu on mobile */
    });
  });


  /* ============================================================
     3. HIGHLIGHT THE CURRENT SECTION IN THE MENU
     ============================================================ */
  function highlightMenu() {
    var currentSectionId = "home";
    var scrollPosition = window.scrollY + 150;      /* small offset for the header */

    sections.forEach(function (section) {
      if (scrollPosition >= section.offsetTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    menuLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentSectionId) {
        link.classList.add("active");
      }
    });
  }


  /* ============================================================
     4. HEADER SHADOW + BACK-TO-TOP BUTTON
     Runs every time the user scrolls.
     ============================================================ */
  function handleScroll() {
    /* Header gets a border/shadow after scrolling a little */
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    /* Show the back-to-top button after scrolling 400px */
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

    highlightMenu();
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();                                   /* run once at the start */

  /* Clicking the back-to-top button scrolls to the top smoothly */
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  /* ============================================================
     5. DARK / LIGHT MODE TOGGLE
     We remember the choice using localStorage (browser memory).
     ============================================================ */
  function applyTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light-mode");
      themeToggle.textContent = "☀️";               /* sun icon in light mode */
    } else {
      document.body.classList.remove("light-mode");
      themeToggle.textContent = "🌙";               /* moon icon in dark mode */
    }
  }

  /* Load the saved theme (if any). try/catch avoids errors if storage is blocked */
  var savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolioTheme") || "dark";
  } catch (error) {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", function () {
    var newTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
    applyTheme(newTheme);

    try {
      localStorage.setItem("portfolioTheme", newTheme);
    } catch (error) {
      /* If saving fails, the theme still works for this visit */
    }
  });


  /* ============================================================
     6. TYPING ANIMATION
     Types a sentence letter by letter, deletes it, then types
     the next sentence. Edit the list below to change the text.
     ============================================================ */
  var typingSentences = [
    "Hello! I'm a passionate learner and aspiring software developer.",
    "I love building creative web projects.",
    "I am curious about AI and problem-solving."
  ];

  var sentenceIndex = 0;      /* which sentence we are typing */
  var letterIndex = 0;        /* how many letters are shown */
  var isDeleting = false;     /* are we typing or deleting? */

  function typeEffect() {
    var currentSentence = typingSentences[sentenceIndex];
    var speed = 70;           /* milliseconds per letter */

    if (isDeleting) {
      letterIndex--;
      speed = 30;             /* deleting is faster */
    } else {
      letterIndex++;
    }

    /* substring(0, n) gives the first n letters */
    typingText.textContent = currentSentence.substring(0, letterIndex);

    if (!isDeleting && letterIndex === currentSentence.length) {
      /* Finished typing: wait, then start deleting */
      isDeleting = true;
      speed = 1800;
    } else if (isDeleting && letterIndex === 0) {
      /* Finished deleting: go to the next sentence */
      isDeleting = false;
      sentenceIndex = (sentenceIndex + 1) % typingSentences.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();


  /* ============================================================
     7. SCROLL REVEAL ANIMATION
     IntersectionObserver tells us when an element enters the screen.
     Then we add the class "visible" (the CSS does the animation).
     ============================================================ */
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);   /* animate only once */
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    /* Very old browsers: just show everything */
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }


  /* ============================================================
     8. INTERACTIVE PROJECT CARDS
     Click a card (or press Enter) to show / hide more details.
     ============================================================ */
  function toggleProjectCard(card) {
    card.classList.toggle("expanded");
  }

  projectCards.forEach(function (card) {
    card.addEventListener("click", function (event) {
      /* If the GitHub button was clicked, let the link work normally */
      if (event.target.closest("a")) {
        return;
      }
      toggleProjectCard(card);
    });

    /* Keyboard support: Enter or Space opens the card */
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleProjectCard(card);
      }
    });
  });


  /* ============================================================
     9. CONTACT FORM CHECK
     We check that the fields are filled in correctly.
     NOTE: This form does not send a real email yet (see the
     explanation after the code for how to connect it).
     ============================================================ */
  function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = "form-status " + type;   /* "success" or "error" */
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();                         /* stop the page from reloading */

    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var messageInput = document.getElementById("message");

    var nameValue = nameInput.value.trim();         /* trim removes extra spaces */
    var emailValue = emailInput.value.trim();
    var messageValue = messageInput.value.trim();

    /* Remove old red borders */
    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    messageInput.classList.remove("error");

    /* Check each field one by one */
    if (nameValue === "") {
      nameInput.classList.add("error");
      showStatus("Please enter your name.", "error");
      return;
    }

    /* A simple email check: must look like something@something.something */
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
      emailInput.classList.add("error");
      showStatus("Please enter a valid email address.", "error");
      return;
    }

    if (messageValue === "") {
      messageInput.classList.add("error");
      showStatus("Please write a message.", "error");
      return;
    }

    /* Everything is fine.
       We open the visitor's email app with the message already written.
       Change myEmailAddress to YOUR real email address. */
    var myEmailAddress = "rani.junwalcse2024@indoreinstitute.com";
    var emailSubject = "Portfolio message from " + nameValue;
    var emailBody = messageValue + "\n\nFrom: " + nameValue + " (" + emailValue + ")";

    /* encodeURIComponent makes the text safe to put inside a link */
    window.location.href =
      "mailto:" + myEmailAddress +
      "?subject=" + encodeURIComponent(emailSubject) +
      "&body=" + encodeURIComponent(emailBody);

    showStatus("Thank you, " + nameValue + "! Your email app is opening so you can send the message.", "success");
    contactForm.reset();                            /* clear the form */
  });


  /* ============================================================
     10. FOOTER YEAR
     Puts the current year in the footer automatically.
     ============================================================ */
  document.getElementById("currentYear").textContent = new Date().getFullYear();

});
