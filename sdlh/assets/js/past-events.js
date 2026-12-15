(function () {
	'use strict';

	var MONTHS = [
		'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
		'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
	];

	var rawEvents = Array.isArray(window.SDLH_PAST_EVENTS) ? window.SDLH_PAST_EVENTS : [];

	var events = rawEvents.filter(function (item) {
		return item && typeof item === 'object';
	}).map(function (item, index) {
		var copy = {};

		Object.keys(item).forEach(function (key) {
			copy[key] = item[key];
		});

		copy.id = copy.id ? String(copy.id) : 'event-' + (index + 1);

		return copy;
	}).sort(function (a, b) {
		return String(b.date || '').localeCompare(String(a.date || ''));
	});

	function escapeHtml(value) {
		return String(value == null ? '' : value)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#039;');
	}

	function formatDate(value) {
		var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));

		if (!match) {
			return String(value || '');
		}

		var month = parseInt(match[2], 10) - 1;
		var day = parseInt(match[3], 10);

		if (month < 0 || month > 11) {
			return String(value || '');
		}

		return day + ' ' + MONTHS[month] + ' ' + match[1];
	}

	function plural(count, forms) {
		var n = Math.abs(count) % 100;
		var n1 = n % 10;

		if (n > 10 && n < 20) {
			return forms[2];
		}

		if (n1 > 1 && n1 < 5) {
			return forms[1];
		}

		if (n1 === 1) {
			return forms[0];
		}

		return forms[2];
	}

	function getDescription(event) {
		var description = event.description;

		if (Array.isArray(description)) {
			return description.filter(function (paragraph) {
				return String(paragraph || '').trim() !== '';
			});
		}

		if (typeof description === 'string') {
			return description.split(/\n{2,}/).map(function (paragraph) {
				return paragraph.trim();
			}).filter(Boolean);
		}

		return [];
	}

	function getExcerpt(event) {
		if (event.excerpt) {
			return String(event.excerpt);
		}

		var paragraphs = getDescription(event);
		var text = paragraphs.length ? String(paragraphs[0]) : '';

		if (text.length > 180) {
			text = text.slice(0, 177).replace(/\s+\S*$/, '') + '...';
		}

		return text;
	}

	function getPhotos(event) {
		if (!Array.isArray(event.photos)) {
			return [];
		}

		return event.photos.filter(function (photo) {
			return typeof photo === 'string' && photo.trim() !== '';
		});
	}

	function eventUrl(event) {
		return 'past-event.html?id=' + encodeURIComponent(event.id);
	}

	function cardHtml(event) {
		var href = eventUrl(event);
		var metaParts = [];

		if (event.date) {
			metaParts.push(formatDate(event.date));
		}

		if (event.city) {
			metaParts.push(event.city);
		}

		var media = event.cover
			? '<img src="' + escapeHtml(event.cover) + '" alt="' + escapeHtml(event.title || '') + '" loading="lazy">'
			: '<span class="past-event-card__placeholder" aria-hidden="true">СДЛХ</span>';
		var totalPhotos = (event.cover ? 1 : 0) + getPhotos(event).length;
		var badge = totalPhotos > 1
			? '<span class="past-event-card__count">' + totalPhotos + ' фото</span>'
			: '';

		return '' +
			'<article class="past-event-card">' +
				'<a class="past-event-card__media" href="' + href + '" tabindex="-1" aria-hidden="true">' +
					media +
					badge +
				'</a>' +
				'<div class="past-event-card__body">' +
					'<p class="past-event-card__meta">' + escapeHtml(metaParts.join(' · ')) + '</p>' +
					'<h3 class="past-event-card__title"><a href="' + href + '">' + escapeHtml(event.title || 'Мероприятие') + '</a></h3>' +
					'<p class="past-event-card__excerpt">' + escapeHtml(getExcerpt(event)) + '</p>' +
					'<a class="past-event-card__link" href="' + href + '">Смотреть фото и подробности</a>' +
				'</div>' +
			'</article>';
	}

	function initFeatured() {
		var sections = document.querySelectorAll('[data-past-events-featured]');

		if (!sections.length || !events.length) {
			return;
		}

		sections.forEach(function (section) {
			var grid = section.querySelector('[data-past-events-grid]');

			if (!grid) {
				return;
			}

			grid.innerHTML = events.slice(0, 3).map(cardHtml).join('');
			section.hidden = false;
		});
	}

	function initList() {
		var list = document.getElementById('sdlh-past-events-list');

		if (!list) {
			return;
		}

		var filters = document.getElementById('sdlh-past-events-filters');
		var count = document.getElementById('sdlh-past-events-count');
		var empty = document.getElementById('sdlh-past-events-empty');
		var toolbar = document.getElementById('sdlh-past-events-toolbar');
		var activeYear = 'all';

		if (!events.length) {
			list.hidden = true;

			if (toolbar) {
				toolbar.hidden = true;
			}

			if (empty) {
				empty.hidden = false;
			}

			return;
		}

		if (empty) {
			empty.hidden = true;
		}

		var years = [];

		events.forEach(function (event) {
			var match = /^(\d{4})/.exec(String(event.date || ''));

			if (match && years.indexOf(match[1]) === -1) {
				years.push(match[1]);
			}
		});

		years.sort(function (a, b) {
			return b.localeCompare(a);
		});

		function render() {
			var filtered = activeYear === 'all'
				? events
				: events.filter(function (event) {
					return String(event.date || '').indexOf(activeYear) === 0;
				});

			list.innerHTML = filtered.map(cardHtml).join('');

			if (count) {
				count.textContent = filtered.length + ' ' + plural(filtered.length, ['мероприятие', 'мероприятия', 'мероприятий']);
			}

			if (filters) {
				filters.querySelectorAll('.chip').forEach(function (chip) {
					var isActive = chip.getAttribute('data-year') === activeYear;

					chip.classList.toggle('is-active', isActive);
					chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
				});
			}
		}

		if (filters) {
			var chipList = ['all'].concat(years);

			filters.innerHTML = chipList.map(function (year) {
				var label = year === 'all' ? 'Все годы' : year;

				return '<button class="chip" type="button" data-year="' + escapeHtml(year) + '" aria-pressed="false">' + escapeHtml(label) + '</button>';
			}).join('');

			filters.addEventListener('click', function (event) {
				var chip = event.target.closest('.chip');

				if (!chip) {
					return;
				}

				activeYear = chip.getAttribute('data-year') || 'all';
				render();
			});
		}

		render();
	}

	function initLightbox(photos, title) {
		if (!photos.length) {
			return null;
		}

		var box = document.createElement('div');
		var hasNav = photos.length > 1;

		box.className = 'past-events-lightbox';
		box.hidden = true;
		box.setAttribute('role', 'dialog');
		box.setAttribute('aria-modal', 'true');
		box.setAttribute('aria-label', 'Просмотр фотографий: ' + (title || ''));

		box.innerHTML = '' +
			'<button class="past-events-lightbox__close" type="button" aria-label="Закрыть">' +
				'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
			'</button>' +
			(hasNav ? '<button class="past-events-lightbox__prev" type="button" aria-label="Предыдущее фото"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '') +
			'<img class="past-events-lightbox__img" src="" alt="">' +
			(hasNav ? '<button class="past-events-lightbox__next" type="button" aria-label="Следующее фото"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '');

		document.body.appendChild(box);

		var image = box.querySelector('.past-events-lightbox__img');
		var current = 0;

		function show(index) {
			current = (index + photos.length) % photos.length;
			image.src = photos[current];
			image.alt = (title || 'Фото с мероприятия') + ' - фото ' + (current + 1);
		}

		function open(index) {
			show(index);
			box.hidden = false;
			document.body.style.overflow = 'hidden';
			box.querySelector('.past-events-lightbox__close').focus();
		}

		function close() {
			box.hidden = true;
			document.body.style.overflow = '';
		}

		box.querySelector('.past-events-lightbox__close').addEventListener('click', close);

		var prev = box.querySelector('.past-events-lightbox__prev');
		var next = box.querySelector('.past-events-lightbox__next');

		if (prev) {
			prev.addEventListener('click', function () {
				show(current - 1);
			});
		}

		if (next) {
			next.addEventListener('click', function () {
				show(current + 1);
			});
		}

		box.addEventListener('click', function (event) {
			if (event.target === box) {
				close();
			}
		});

		document.addEventListener('keydown', function (event) {
			if (box.hidden) {
				return;
			}

			if (event.key === 'Escape') {
				close();
			} else if (event.key === 'ArrowLeft' && hasNav) {
				show(current - 1);
			} else if (event.key === 'ArrowRight' && hasNav) {
				show(current + 1);
			}
		});

		return { open: open };
	}

	function initDetail() {
		var container = document.querySelector('[data-past-event-detail]');

		if (!container) {
			return;
		}

		var titleEl = document.getElementById('sdlh-past-event-title');
		var metaEl = document.getElementById('sdlh-past-event-meta');
		var params = new URLSearchParams(window.location.search);
		var id = params.get('id');
		var event = null;

		for (var i = 0; i < events.length; i++) {
			if (events[i].id === id) {
				event = events[i];
				break;
			}
		}

		if (!event) {
			if (titleEl) {
				titleEl.textContent = 'Мероприятие не найдено';
			}

			if (metaEl) {
				metaEl.textContent = 'Возможно, ссылка устарела или мероприятие ещё не опубликовано.';
			}

			container.innerHTML = '' +
				'<div class="past-event__missing">' +
					'<p>В архиве нет мероприятия с таким адресом. Вернитесь к списку прошедших встреч.</p>' +
					'<a class="btn btn--primary" href="past-events.html">К списку мероприятий</a>' +
				'</div>';

			return;
		}

		var metaParts = [];

		if (event.date) {
			metaParts.push(formatDate(event.date));
		}

		if (event.city) {
			metaParts.push(event.city);
		}

		if (event.place) {
			metaParts.push(event.place);
		}

		if (titleEl) {
			titleEl.textContent = event.title || 'Мероприятие';
		}

		if (metaEl) {
			metaEl.textContent = metaParts.join(' · ');
		}

		document.title = (event.title || 'Мероприятие') + ' - СДЛХ России';

		var paragraphs = getDescription(event);
		var allPhotos = [];
		if (event.cover) {
			allPhotos.push(event.cover);
		}
		allPhotos = allPhotos.concat(getPhotos(event));
		var html = '<a class="past-event__back" href="past-events.html">К списку мероприятий</a>';

		if (allPhotos.length) {
			var hasMany = allPhotos.length > 1;
			html += '<div class="past-event__slider" data-slider tabindex="0" aria-label="Фотографии мероприятия">' +
				'<div class="past-event__slides">' +
					allPhotos.map(function (photo, index) {
						return '<button class="past-event__slide' + (index === 0 ? ' is-active' : '') + '" type="button" data-index="' + index + '" aria-label="Открыть фото ' + (index + 1) + ' из ' + allPhotos.length + '">' +
							'<img src="' + escapeHtml(photo) + '" alt="' + escapeHtml(event.title || 'Мероприятие') + ' - фото ' + (index + 1) + '"' + (index === 0 ? '' : ' loading="lazy"') + '>' +
						'</button>';
					}).join('') +
				'</div>' +
				(hasMany
					? '<button class="past-event__nav past-event__nav--prev" type="button" aria-label="Предыдущее фото"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
					  '<button class="past-event__nav past-event__nav--next" type="button" aria-label="Следующее фото"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
					: '') +
				(hasMany
					? '<div class="past-event__slider-bar">' +
						'<span class="past-event__counter" aria-live="polite">1 / ' + allPhotos.length + '</span>' +
						'<div class="past-event__dots" role="group" aria-label="Выбор фото">' +
							allPhotos.map(function (photo, index) {
								return '<button class="past-event__dot' + (index === 0 ? ' is-active' : '') + '" type="button" data-index="' + index + '" aria-label="Фото ' + (index + 1) + '"' + (index === 0 ? ' aria-current="true"' : '') + '></button>';
							}).join('') +
						'</div>' +
					  '</div>'
					: '') +
			'</div>';
		}

		if (paragraphs.length) {
			html += '<div class="past-event__content content-wrap">' + paragraphs.map(function (paragraph) {
				return '<p>' + escapeHtml(paragraph) + '</p>';
			}).join('') + '</div>';
		}

		if (event.source) {
			html += '<div class="past-event__source"><a class="btn btn--ghost" href="' + escapeHtml(event.source) + '" target="_blank" rel="noopener">Открыть пост в Telegram</a></div>';
		}

		container.innerHTML = html;

		var lightbox = initLightbox(allPhotos, event.title);
		var slider = container.querySelector('[data-slider]');

		if (slider) {
			var slides = slider.querySelectorAll('.past-event__slide');
			var dots = slider.querySelectorAll('.past-event__dot');
			var counter = slider.querySelector('.past-event__counter');
			var prevBtn = slider.querySelector('.past-event__nav--prev');
			var nextBtn = slider.querySelector('.past-event__nav--next');
			var current = 0;

			var goTo = function (index) {
				if (!slides.length) {
					return;
				}
				current = (index + slides.length) % slides.length;
				slides.forEach(function (slide, i) {
					slide.classList.toggle('is-active', i === current);
				});
				dots.forEach(function (dot, i) {
					var active = i === current;
					dot.classList.toggle('is-active', active);
					if (active) {
						dot.setAttribute('aria-current', 'true');
					} else {
						dot.removeAttribute('aria-current');
					}
				});
				if (counter) {
					counter.textContent = (current + 1) + ' / ' + slides.length;
				}
			};

			slides.forEach(function (slide) {
				slide.addEventListener('click', function () {
					if (lightbox) {
						lightbox.open(parseInt(slide.getAttribute('data-index'), 10) || 0);
					}
				});
			});

			if (prevBtn) {
				prevBtn.addEventListener('click', function () {
					goTo(current - 1);
				});
			}
			if (nextBtn) {
				nextBtn.addEventListener('click', function () {
					goTo(current + 1);
				});
			}
			dots.forEach(function (dot) {
				dot.addEventListener('click', function () {
					goTo(parseInt(dot.getAttribute('data-index'), 10) || 0);
				});
			});
			slider.addEventListener('keydown', function (event) {
				if (event.key === 'ArrowLeft') {
					event.preventDefault();
					goTo(current - 1);
				} else if (event.key === 'ArrowRight') {
					event.preventDefault();
					goTo(current + 1);
				}
			});
			var touchStart = null;
			slider.addEventListener('touchstart', function (event) {
				if (event.touches && event.touches.length) {
					touchStart = event.touches[0].clientX;
				}
			}, { passive: true });
			slider.addEventListener('touchend', function (event) {
				if (touchStart === null || !event.changedTouches || !event.changedTouches.length) {
					return;
				}
				var dx = event.changedTouches[0].clientX - touchStart;
				if (Math.abs(dx) > 40) {
					goTo(current + (dx < 0 ? 1 : -1));
				}
				touchStart = null;
			}, { passive: true });
		}
	}

	initFeatured();
	initList();
	initDetail();
})();
