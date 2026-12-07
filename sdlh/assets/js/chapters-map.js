(function () {
	'use strict';

	var root = document.getElementById('sdlh-chapters');
	var mapEl = document.getElementById('sdlh-map');

	if (!root || !mapEl) {
		return;
	}

	var data = [];

	var jsonEl = document.getElementById('sdlh-chapters-data');

	if (jsonEl) {
		try {
			data = JSON.parse(jsonEl.textContent || jsonEl.innerHTML || '[]');
		} catch (error) {
			data = [];
		}
	}

	if ((!data || !data.length) && Array.isArray(window.SDLH_CHAPTERS)) {
		data = window.SDLH_CHAPTERS;
	}

	if ((!data || !data.length) && window.sdlhData && Array.isArray(window.sdlhData.chapters)) {
		data = window.sdlhData.chapters;
	}

	data = (data || [])
		.filter(function (chapter) {
			return chapter && chapter.lat && chapter.lng;
		})
		.map(function (chapter) {
			return {
				city: String(chapter.city || ''),
				country: String(chapter.country || ''),
				status: String(chapter.status || 'active'),
				address: String(chapter.address || ''),
				lat: parseFloat(chapter.lat),
				lng: parseFloat(chapter.lng),
				leader: String(chapter.leader || ''),
				telegram: String(chapter.telegram || ''),
				phone: String(chapter.phone || ''),
				description: String(chapter.description || '')
			};
		});

	if (!data.length) {
		return;
	}

	var listEl = document.getElementById('sdlh-chapters-list');
	var countEl = document.getElementById('sdlh-chapters-count');
	var emptyEl = document.getElementById('sdlh-chapters-empty');
	var filterEl = document.getElementById('sdlh-country-filter');
	var searchEl = document.getElementById('sdlh-city-search');
	var clearEl = document.getElementById('sdlh-search-clear');

	var hasLeaflet = typeof window.L !== 'undefined';
	var map = null;
	var markers = [];
	var activeIndex = -1;
	var query = '';
	var country = 'all';

	function escapeHtml(value) {
		return String(value || '').replace(/[&<>"']/g, function (character) {
			return {
				'&': '&amp;',
				'<': '&lt;',
				'>': '&gt;',
				'"': '&quot;',
				"'": '&#39;'
			}[character];
		});
	}

	function normalize(value) {
		return String(value || '')
			.toLowerCase()
			.replace(/ё/g, 'е')
			.trim();
	}

	function plural(number, forms) {
		var abs = Math.abs(number) % 100;
		var last = abs % 10;

		if (abs > 10 && abs < 20) {
			return forms[2];
		}

		if (last > 1 && last < 5) {
			return forms[1];
		}

		if (last === 1) {
			return forms[0];
		}

		return forms[2];
	}

	function matches(chapter) {
		if (country !== 'all' && chapter.country !== country) {
			return false;
		}

		if (!query) {
			return true;
		}

		var needle = normalize(query);

		return (
			normalize(chapter.city).indexOf(needle) !== -1 ||
			normalize(chapter.country).indexOf(needle) !== -1 ||
			normalize(chapter.leader).indexOf(needle) !== -1 ||
			normalize(chapter.address).indexOf(needle) !== -1
		);
	}

	function makeIcon(isActive, status) {
		if (!hasLeaflet) {
			return null;
		}

		var classes = 'sdlh-marker';

		if (status === 'planned') {
			classes += ' sdlh-marker--planned';
		}

		if (isActive) {
			classes += ' is-active';
		}

		return L.divIcon({
			className: classes,
			html: '<span class="sdlh-marker__dot"></span>',
			iconSize: [20, 20],
			iconAnchor: [10, 10],
			popupAnchor: [0, -12]
		});
	}

	function popupHtml(chapter) {
		var html = '<div class="sdlh-popup">';
		html += '<p class="sdlh-popup__city">' + escapeHtml(chapter.city) + '</p>';

		if (chapter.country) {
			html += '<p class="sdlh-popup__country">' + escapeHtml(chapter.country) + '</p>';
		}

		if (chapter.leader) {
			html += '<p class="sdlh-popup__leader">' + escapeHtml(chapter.leader) + '</p>';
		}

		if (chapter.address) {
			html += '<p class="sdlh-popup__address">' + escapeHtml(chapter.address) + '</p>';
		}

		if (chapter.telegram) {
			html +=
				'<a class="sdlh-popup__link" href="' +
				escapeHtml(chapter.telegram) +
				'" target="_blank" rel="noopener">Написать в Telegram</a>';
		}

		html += '</div>';

		return html;
	}

	function cardHtml(chapter) {
		var planned = chapter.status === 'planned';
		var html = '<div class="chapter-card__top"><div>';
		html += '<p class="chapter-card__city">' + escapeHtml(chapter.city) + '</p>';

		if (chapter.country) {
			html += '<p class="chapter-card__country">' + escapeHtml(chapter.country) + '</p>';
		}

		html +=
			'</div><span class="badge ' +
			(planned ? 'badge--planned' : 'badge--active') +
			'">' +
			(planned ? 'Планируется' : 'Действует') +
			'</span></div>';

		if (chapter.leader) {
			html +=
				'<p class="chapter-card__leader"><span>Лидер:</span> ' +
				escapeHtml(chapter.leader) +
				'</p>';
		}

		if (chapter.address) {
			html += '<p class="chapter-card__address">' + escapeHtml(chapter.address) + '</p>';
		}

		if (chapter.description) {
			html += '<p class="chapter-card__desc">' + escapeHtml(chapter.description) + '</p>';
		}

		return html;
	}

	function updateCount(found) {
		var total = data.length;

		if (found === total) {
			countEl.textContent =
				'Показано ' + found + ' ' + plural(found, ['отделение', 'отделения', 'отделений']);
			return;
		}

		countEl.textContent =
			'Найдено ' +
			found +
			' из ' +
			total +
			' ' +
			plural(total, ['отделения', 'отделений', 'отделений']);
	}

	function setActiveMarker(index) {
		if (!hasLeaflet) {
			return;
		}

		markers.forEach(function (marker, markerIndex) {
			marker.setIcon(makeIcon(markerIndex === index, data[markerIndex].status));
		});
	}

	function updateMarkers() {
		if (!hasLeaflet || !map) {
			return;
		}

		markers.forEach(function (marker, index) {
			var visible = matches(data[index]);

			if (visible && !map.hasLayer(marker)) {
				marker.addTo(map);
			}

			if (!visible && map.hasLayer(marker)) {
				map.removeLayer(marker);
			}
		});
	}

	function renderList() {
		var found = [];

		data.forEach(function (chapter, index) {
			if (matches(chapter)) {
				found.push(index);
			}
		});

		listEl.innerHTML = '';

		found.forEach(function (index) {
			var chapter = data[index];
			var item = document.createElement('li');

			item.className = 'chapter-card';
			item.dataset.index = String(index);
			item.tabIndex = 0;
			item.setAttribute('role', 'button');
			item.setAttribute('aria-label', chapter.city + (chapter.country ? ', ' + chapter.country : ''));
			item.innerHTML = cardHtml(chapter);

			item.addEventListener('click', function () {
				select(index, 'list');
			});

			item.addEventListener('keydown', function (event) {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault();
					select(index, 'list');
				}
			});

			listEl.appendChild(item);
		});

		updateCount(found.length);
		emptyEl.hidden = found.length !== 0;

		return found;
	}

	function fitTo(found) {
		if (!hasLeaflet || !map || !found.length) {
			return;
		}

		if (found.length === 1) {
			var only = data[found[0]];
			map.flyTo([only.lat, only.lng], 6, { duration: 0.7 });
			return;
		}

		var bounds = L.latLngBounds(
			found.map(function (index) {
				return [data[index].lat, data[index].lng];
			})
		);

		map.fitBounds(bounds, { padding: [40, 40], maxZoom: 6 });
	}

	function applyFilter() {
		activeIndex = -1;
		setActiveMarker(-1);
		updateMarkers();

		var found = renderList();

		fitTo(found);
	}

	function select(index, source) {
		var chapter = data[index];

		if (!chapter) {
			return;
		}

		activeIndex = index;

		if (hasLeaflet) {
			setActiveMarker(index);

			if (map.hasLayer(markers[index])) {
				markers[index].openPopup();
			} else {
				markers[index].addTo(map);
				markers[index].openPopup();
			}

			if (source !== 'map') {
				map.flyTo([chapter.lat, chapter.lng], 7, { duration: 0.8 });
			}
		}

		var cards = listEl.querySelectorAll('.chapter-card');

		cards.forEach(function (card) {
			var isActive = parseInt(card.dataset.index, 10) === index;

			card.classList.toggle('is-active', isActive);

			if (isActive && source === 'map') {
				card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
			}
		});
	}

	function buildFilters() {
		if (!filterEl) {
			return;
		}

		var countries = [];

		data.forEach(function (chapter) {
			if (chapter.country && countries.indexOf(chapter.country) === -1) {
				countries.push(chapter.country);
			}
		});

		countries.sort(function (a, b) {
			return a.localeCompare(b, 'ru');
		});

		filterEl.innerHTML = '';

		var makeChip = function (value, label) {
			var chip = document.createElement('button');

			chip.type = 'button';
			chip.className = 'chip' + (value === country ? ' is-active' : '');
			chip.textContent = label;
			chip.dataset.country = value;

			chip.addEventListener('click', function () {
				country = value;

				Array.prototype.forEach.call(filterEl.children, function (child) {
					child.classList.toggle('is-active', child === chip);
				});

				applyFilter();
			});

			filterEl.appendChild(chip);
		};

		makeChip('all', 'Все');

		countries.forEach(function (name) {
			makeChip(name, name);
		});
	}

	if (searchEl) {
		var searchTimer = null;

		searchEl.addEventListener('input', function () {
			query = searchEl.value;

			if (clearEl) {
				clearEl.hidden = !query;
			}

			window.clearTimeout(searchTimer);
			searchTimer = window.setTimeout(applyFilter, 180);
		});
	}

	if (clearEl && searchEl) {
		clearEl.addEventListener('click', function () {
			searchEl.value = '';
			query = '';
			clearEl.hidden = true;
			applyFilter();
			searchEl.focus();
		});
	}

	if (hasLeaflet) {
		map = L.map(mapEl, {
			scrollWheelZoom: false,
			zoomControl: true,
			attributionControl: true
		});

		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
			maxZoom: 19
		}).addTo(map);

		map.attributionControl.setPrefix(false);

		data.forEach(function (chapter, index) {
			var marker = L.marker([chapter.lat, chapter.lng], {
				icon: makeIcon(false, chapter.status),
				title: chapter.city,
				keyboard: true
			});

			marker.bindPopup(popupHtml(chapter));
			marker.on('click', function () {
				select(index, 'map');
			});

			markers.push(marker);
			marker.addTo(map);
		});
	}

	buildFilters();
	applyFilter();

	if (hasLeaflet) {
		window.setTimeout(function () {
			map.invalidateSize();
		}, 200);

		window.addEventListener('load', function () {
			map.invalidateSize();
		});

		var resizeTimer = null;

		window.addEventListener('resize', function () {
			window.clearTimeout(resizeTimer);
			resizeTimer = window.setTimeout(function () {
				map.invalidateSize();
			}, 200);
		});
	}
})();
