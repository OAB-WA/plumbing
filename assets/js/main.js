(($) => {
  "use strict";

  // ======================
  // Table of Contents
  // ======================
  // 01. Window Load
  // 02. Window Scroll
  // 03. Document Ready
  //     03.1 Scroll to Top Button
  //     03.2 AOS Init
  //     03.3 Mobile Submenu Toggle
  //     03.4 Progress & Counter Observer
  //     03.5 Magnific Popup
  //     03.6 Background Image Set
  //     03.7 Swiper Sliders
  //     03.8 Hero Swiper
  //     03.9 Clients-slider
  //     03.10 SVG Scroll Ring
  //     03.11 Contact Form Submission

  // ======================
  // 01. Window Load
  // ======================
  $(window).on("load", () => {
    $(".preloader").delay(1500).fadeOut(500);
  });

  // ======================
  // 02. Window Scroll
  // ======================
  $(window).on("scroll", () => {
    const scrollTop = $(window).scrollTop();

    $(".header-main").toggleClass("fixed-header", scrollTop >= 160);
    $(".btn-scroll-top").toggleClass("active", scrollTop > 100);

    if (typeof window.updateRingProgress === "function") {
      window.updateRingProgress(scrollTop);
    }
  });

  // ======================
  // 03. Document Ready
  // ======================
  $(() => {
    // === 03.1 Scroll to Top Button ===
    $(".btn-scroll-top").on("click", (e) => {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 500);
    });

    // === 03.2 AOS Init ===
    if (window.AOS) {
      AOS.init({
        once: true,
        offset: 0,
        duration: 200,
      });
    }

    // === 03.3 Mobile Submenu Toggle ===
    $(".nav-menu-mobile").on(
      "click",
      ".has-submenu > .nav-menu-link",
      function (e) {
        e.preventDefault();
        const $parent = $(this).parent();
        const $submenu = $parent.children(".nav-submenu");

        const isVisible = $submenu.is(":visible");

        $parent
          .toggleClass("submenu-open", !isVisible)
          .siblings()
          .removeClass("submenu-open")
          .children(".nav-submenu")
          .slideUp(300);

        $submenu.slideToggle(300);
      }
    );

    // === 03.4 Progress & Counter Observer ===
    const counterUp = window.counterUp?.default;

    function animateEntry(entry, observer) {
      if (!entry.isIntersecting) return;

      const $el = $(entry.target);

      if ($el.hasClass("counter") && !$el.hasClass("counted") && counterUp) {
        counterUp(entry.target, { duration: 2000, delay: 16 });
        $el.addClass("counted");
      }

      if ($el.hasClass("progress-bar") && !$el.hasClass("animated")) {
        const targetWidth = parseFloat($el.data("width")) || 0;
        $el.css("width", `${targetWidth}%`).addClass("animated");
      }

      observer.unobserve(entry.target);
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => animateEntry(entry, obs));
        },
        { threshold: 0.3 }
      );

      $(".counter, .progress-bar").each((_, el) => observer.observe(el));
    } else {
      $(".counter").each(function () {
        if (!$(this).hasClass("counted") && counterUp) {
          counterUp(this, { duration: 2000, delay: 16 });
          $(this).addClass("counted");
        }
      });

      $(".progress-bar").each(function () {
        const targetWidth = parseFloat($(this).data("width")) || 0;
        $(this).css("width", `${targetWidth}%`).addClass("animated");
      });
    }

    // === 03.5 Magnific Popup ===
    if ($.fn.magnificPopup) {
      $(".gallery-image-zoom-trigger").magnificPopup({
        type: "image",
        removalDelay: 300,
        mainClass: "mfp-fade",
        gallery: { enabled: true },
      });

      $(".btn-video-popup").magnificPopup({
        type: "iframe",
        removalDelay: 300,
        mainClass: "mfp-fade",
      });
    }

    // === 03.6 Background Image Set ===
    $(".background-img").each(function () {
      const bg = $(this).data("background-image");
      if (bg) {
        $(this).css("background-image", `url(${bg})`);
      }
    });

    // === 03.7 Swiper Sliders ===
    if (window.Swiper) {
      $(".swiper-container").each(function () {
        const $container = $(this);
        const cols = +$container.data("cols") || 1;
        const gap = +$container.data("gap") || 30;
        const autoplayAttr = $container.data("autoplay");
        const $section = $container.closest(".section");

        new Swiper(this, {
          slidesPerView: cols,
          spaceBetween: gap,
          autoHeight: true,
          simulateTouch: true,
          grabCursor: true,
          pagination: {
            el: $container.find(".swiper-pagination")[0],
            clickable: true,
          },
          navigation: {
            nextEl: $section.find(".swiper-btn-next")[0],
            prevEl: $section.find(".swiper-btn-prev")[0],
          },
          autoplay:
            autoplayAttr === false || autoplayAttr === "false"
              ? false
              : { delay: 2500, disableOnInteraction: false },
          breakpoints: {
            0: { slidesPerView: 1, spaceBetween: 30 },
            768: { slidesPerView: Math.min(cols, 2), spaceBetween: 30 },
            992: { slidesPerView: Math.max(1, cols - 1), spaceBetween: 30 },
            1200: { slidesPerView: cols, spaceBetween: gap + 10 },
          },
        });
      });

      // === 03.8 Hero Swiper ===
      if ($(".swiper-hero").length) {
        new Swiper(".swiper-hero", {
          direction: "vertical",
          effect: "fade",
          loop: true,
          autoplay: { delay: 5000, disableOnInteraction: false },
          fadeEffect: { crossFade: true },
          autoHeight: true,
          pagination: { el: ".swiper-pagination", clickable: true },
          navigation: {
            nextEl: ".swiper-button-next, .swiper-btn-next",
            prevEl: ".swiper-button-prev, .swiper-btn-prev",
          },
          allowTouchMove: false,
          touchReleaseOnEdges: true,
        });
      }

      // === 03.9 Clients-slider ===
      if ($("#clients-slider").length) {
        new Swiper("#clients-slider", {
          spaceBetween: 50,
          loop: true,
          autoplay: true,
          breakpoints: {
            0: { slidesPerView: 2 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
            1200: { slidesPerView: 6 },
          },
        });
      }
    }

    // === 03.10 SVG Scroll Ring ===
    const $circle = $(".progress-ring-circle");
    if ($circle.length) {
      const radius = parseFloat($circle.attr("r"));
      const circumference = 2 * Math.PI * radius;

      $circle.css({
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: circumference,
      });

      window.updateRingProgress = (scrollTop) => {
        const scrollPercent =
          scrollTop / ($(document).height() - $(window).height());
        $circle.css("strokeDashoffset", circumference * (1 - scrollPercent));
      };
    }

    // === 03.11 Contact Form Submission ===
    const $contactForm = $("#contact-form");
    if ($contactForm.length) {
      $contactForm.on("submit", function (e) {
        if (!e.isDefaultPrevented()) {
          e.preventDefault();
          const url = "./assets/mail/contact.php";

          $.ajax({
            type: "POST",
            url: url,
            data: $contactForm.serialize(),
            dataType: "json",
            success: (data) => {
              $contactForm.find("#contact-form-messages").empty();
              $contactForm.find(".is-invalid").removeClass("is-invalid");

              if (data.errors) {
                // Show per-field errors
                $.each(data.errors, (field, message) => {
                  const $input = $contactForm.find(`[name="${field}"]`);
                  $input.addClass("is-invalid");
                  $input.after(
                    `<div class="invalid-feedback">${message}</div>`
                  );
                });
              }

              if (data.message) {
                const alertBox = `
                  <div class="alert alert-${data.type || "info"} alert-dismissible fade show" role="alert">
                    ${data.message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                  </div>`;
                $contactForm.find("#contact-form-messages").html(alertBox);
              }

              if (data.type === "success") {
                $contactForm[0].reset();
              }
            },
          });
        }
      });
    }
  });
})(jQuery);
