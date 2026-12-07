(function () {
	'use strict';

	var header = document.querySelector('.js-header');
	var toggle = document.querySelector('.js-nav-toggle');
	var nav = document.getElementById('site-nav');

	if (header) {
		var onScroll = function () {
			header.classList.toggle('is-scrolled', window.scrollY > 8);
		};

		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
	}

	if (toggle && nav) {
		var closeNav = function () {
			toggle.setAttribute('aria-expanded', 'false');
			toggle.setAttribute('aria-label', 'Открыть меню');
			nav.classList.remove('is-open');
		};

		toggle.addEventListener('click', function () {
			var isOpen = toggle.getAttribute('aria-expanded') === 'true';

			toggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
			toggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
			nav.classList.toggle('is-open', !isOpen);
		});

		nav.addEventListener('click', function (event) {
			if (event.target.closest('a') && window.matchMedia('(max-width: 900px)').matches) {
				closeNav();
			}
		});

		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape' && nav.classList.contains('is-open')) {
				closeNav();
				toggle.focus();
			}
		});
	}

	var revealItems = document.querySelectorAll(
		'.section__head, .about__content, .about__values, .event-card, .leader-card, .contact__card'
	);

	if (
		revealItems.length &&
		'IntersectionObserver' in window &&
		!window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 }
		);

		revealItems.forEach(function (item) {
			item.classList.add('reveal');
			observer.observe(item);
		});

		var revealInViewport = function () {
			revealItems.forEach(function (item) {
				var rect = item.getBoundingClientRect();

				if (rect.top < window.innerHeight && rect.bottom > 0) {
					item.classList.add('is-visible');
					observer.unobserve(item);
				}
			});
		};

		window.addEventListener('load', revealInViewport);
		window.setTimeout(revealInViewport, 300);

		window.setTimeout(function () {
			revealItems.forEach(function (item) {
				item.classList.add('is-visible');
			});
		}, 2600);
	}
})();
