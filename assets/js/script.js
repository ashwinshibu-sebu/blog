'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// Project topics are shared by the desktop and mobile layouts.
const topicButtons = document.querySelectorAll('[data-topic]');
const projectCards = document.querySelectorAll('[data-topics]');

for (const button of topicButtons) {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    for (const option of topicButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const card of projectCards) {
      card.hidden = topic !== 'All' && !card.dataset.topics.split('|').includes(topic);
    }
  });
}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
// Project pages link back to the portfolio tab.
function showLinkedPortfolio() {
  if (window.location.hash === "#portfolio") {
    const portfolioButton = Array.from(document.querySelectorAll("[data-nav-link]"))
      .find(button => button.textContent.trim().toLowerCase() === "portfolio");
    portfolioButton?.click();
  }
}
window.addEventListener("DOMContentLoaded", showLinkedPortfolio);
window.addEventListener("hashchange", showLinkedPortfolio);
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

document.querySelector('[data-open-contact]').addEventListener('click', () => {
  document.getElementById('contact-nav').click();
  const heading = document.getElementById('contact-form-title');
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
});

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}

for (const button of document.querySelectorAll('[data-story]')) {
  button.addEventListener('click', () => {
    const reader = document.getElementById(button.dataset.story);
    reader.showModal();
    reader.scrollTop = 0;
  });
}
