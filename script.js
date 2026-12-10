document.addEventListener("DOMContentLoaded", function () {
  var authKey = "crumbCoDemoSignedIn";
  var loginView = document.querySelector('[data-page-view="login"]');
  var siteApp = document.querySelector("#site-app");
  var pageViews = document.querySelectorAll("#site-app [data-page-view]");
  var loginForm = document.querySelector("#login-form");
  var menuToggle = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".main-nav");
  var passwordToggle = document.querySelector(".password-toggle");
  var passwordInput = document.querySelector("#password");

  function showLogin() {
    siteApp.hidden = true;
    loginView.hidden = false;
    document.body.classList.add("login-page");
    document.title = "Log in — Crumb & Co.";
  }

  function showPage(pageName) {
    var pageExists = false;
    pageViews.forEach(function (page) {
      var isCurrent = page.getAttribute("data-page-view") === pageName;
      page.hidden = !isCurrent;
      pageExists = pageExists || isCurrent;
    });

    if (!pageExists) {
      return;
    }

    loginView.hidden = true;
    siteApp.hidden = false;
    document.body.classList.remove("login-page");
    document.querySelectorAll(".main-nav a").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + pageName);
    });

    var pageTitles = {
      home: "Home",
      menu: "Our Menu",
      story: "Our Story",
      visit: "Visit Us"
    };
    document.title = pageTitles[pageName] + " — Crumb & Co.";
    window.scrollTo(0, 0);
    window.setTimeout(function () {
      window.scrollTo(0, 0);
    }, 0);
  }

  function routeFromHash() {
    if (sessionStorage.getItem(authKey) !== "true") {
      showLogin();
      return;
    }

    var requestedPage = window.location.hash.slice(1);
    if (requestedPage === "login" || !document.querySelector('[data-page-view="' + requestedPage + '"]')) {
      requestedPage = "home";
    }
    showPage(requestedPage);
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
      var isOpen = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      document.querySelectorAll(".filter-button").forEach(function (item) {
        item.classList.toggle("selected", item === button);
      });
      document.querySelectorAll(".menu-grid .product-card").forEach(function (card) {
        card.hidden = filter !== "all" && card.getAttribute("data-category") !== filter;
      });
    });
  });

  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", function () {
      var showPassword = passwordInput.type === "password";
      passwordInput.type = showPassword ? "text" : "password";
      passwordToggle.textContent = showPassword ? "Hide" : "Show";
      passwordToggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!loginForm.reportValidity()) {
        return;
      }

      sessionStorage.setItem(authKey, "true");
      window.location.hash = "home";
      showPage("home");
    });
  }

  document.querySelectorAll("[data-logout]").forEach(function (button) {
    button.addEventListener("click", function () {
      sessionStorage.removeItem(authKey);
      loginForm.reset();
      if (passwordToggle) {
        passwordToggle.textContent = "Show";
        passwordToggle.setAttribute("aria-label", "Show password");
      }
      window.location.hash = "login";
      showLogin();
      window.scrollTo(0, 0);
    });
  });

  window.addEventListener("hashchange", routeFromHash);
  window.addEventListener("popstate", routeFromHash);

  if (sessionStorage.getItem(authKey) === "true") {
    routeFromHash();
  } else {
    showLogin();
  }
});
