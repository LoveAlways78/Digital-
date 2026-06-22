(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Roadmap carousel
    $(".roadmap-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            },
            1200:{
                items:5
            }
        }
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });

    var newsletterSignUpTimer = null;

    function createNewsletterSignUpModal() {
        var existing = document.getElementById('newsletterSignUpModal');
        if (existing) {
            return existing;
        }

        var overlay = document.createElement('div');
        overlay.id = 'newsletterSignUpModal';
        overlay.className = 'newsletter-signup-modal-overlay';
        overlay.innerHTML = '<div class="newsletter-signup-modal" role="dialog" aria-modal="true" aria-labelledby="newsletterSignUpTitle">' +
            '<button type="button" class="newsletter-signup-close" aria-label="Close">&times;</button>' +
            '<div class="newsletter-signup-loader" aria-hidden="true"></div>' +
            '<p id="newsletterSignUpTitle" class="newsletter-signup-wait">Please wait</p>' +
            '<div class="newsletter-signup-success" aria-live="polite">Mail registered, you will be getting live update about crypto from us</div>' +
            '</div>';

        document.body.appendChild(overlay);

        overlay.querySelector('.newsletter-signup-close').addEventListener('click', function () {
            closeNewsletterSignUpModal();
        });

        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) {
                closeNewsletterSignUpModal();
            }
        });

        return overlay;
    }

    function openNewsletterSignUpModal() {
        var overlay = createNewsletterSignUpModal();
        var loader = overlay.querySelector('.newsletter-signup-loader');
        var successBox = overlay.querySelector('.newsletter-signup-success');

        overlay.classList.add('open');
        loader.style.display = 'block';
        successBox.style.display = 'none';

        if (newsletterSignUpTimer) {
            clearTimeout(newsletterSignUpTimer);
        }

        newsletterSignUpTimer = setTimeout(function () {
            loader.style.display = 'none';
            successBox.style.display = 'block';
        }, 3000);
    }

    function closeNewsletterSignUpModal() {
        var overlay = document.getElementById('newsletterSignUpModal');
        if (!overlay) {
            return;
        }
        overlay.classList.remove('open');
        if (newsletterSignUpTimer) {
            clearTimeout(newsletterSignUpTimer);
            newsletterSignUpTimer = null;
        }
    }

    function getNewsletterSignUpButton(target) {
        while (target && target !== document.body) {
            if (target.tagName === 'BUTTON' && (target.textContent || '').trim().toLowerCase() === 'signup') {
                var footerBlock = target.closest('.footer');
                if (footerBlock) {
                    return target;
                }
            }
            target = target.parentElement;
        }
        return null;
    }

    document.body.addEventListener('click', function (event) {
        var button = getNewsletterSignUpButton(event.target);
        if (!button) {
            return;
        }

        var footerBlock = button.closest('.footer');
        if (!footerBlock) {
            return;
        }

        var emailInput = footerBlock.querySelector('input[type="text"], input[type="email"]');
        if (!emailInput) {
            return;
        }

        var emailValue = emailInput.value.trim();
        if (emailValue === '') {
            return;
        }

        event.preventDefault();
        openNewsletterSignUpModal();
    });

})(jQuery);

