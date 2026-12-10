// «Слово Жизни» · Валенсия — переключатель языка RU/ES (прототип)
// Перевод по точному совпадению текстовых узлов и ключевых атрибутов.
(function () {
  "use strict";

  var ES = {
    "Где": "Dónde",
    "дома": "en casa",
    "Адрес": "Dirección",
    "Когда": "Cuándo",
    "Салоу": "Salou",
    "Скоро": "Próximamente",
    "Среда": "Miércoles",
    "Всегда": "Siempre",
    "Запись": "Grabación",
    "Кто мы": "Quiénes somos",
    "Мадрид": "Madrid",
    "Малага": "Málaga",
    "Миссия": "Misión",
    "Навыки": "Habilidades",
    "О Боге": "Sobre Dios",
    "Онлайн": "En línea",
    "Пастор": "Pastor",
    "Церкви": "Iglesias",
    "(адрес)": "(dirección)",
    "Видение": "Visión",
    "Вопросы": "Preguntas",
    "Главная": "Inicio",
    "Испания": "España",
    "Команда": "Equipo",
    "Молитва": "Oración",
    "Новости": "Noticias",
    "Общение": "Comunidad",
    "Разделы": "Secciones",
    "Севилья": "Sevilla",
    "События": "Eventos",
    "Суббота": "Sábado",
    "Четверг": "Jueves",
    "Валенсия": "Valencia",
    "Ваше имя": "Tu nombre",
    "Контакты": "Contacto",
    "Молодёжь": "Jóvenes",
    "О Библии": "Sobre la Biblia",
    "О церкви": "Sobre la iglesia",
    "Сарагоса": "Zaragoza",
    "Служение": "Servicio",
    "Служения": "Servicios",
    "Ценности": "Valores",
    "Для детей": "Para niños",
    "Отправить": "Enviar",
    "Партнёрам": "Colaboradores",
    "Подробнее": "Más información",
    "Связаться": "Contactar",
    "Служители": "Servidores",
    "Вероучение": "Doctrina",
    "Как прийти": "Cómo llegar",
    "О крещении": "Sobre el bautismo",
    "О спасении": "Sobre la salvación",
    "Одна семья": "Una familia",
    "Расписание": "Horario",
    "Уточняется": "Por confirmar",
    "Воскресенье": "Domingo",
    "Все события": "Todos los eventos",
    "Направления": "Áreas",
    "Наши церкви": "Nuestras iglesias",
    "Партнёрство": "Colaboración",
    "Прямой эфир": "En directo",
    "Ритм недели": "Ritmo semanal",
    "Слово Жизни": "Palabra de Vida",
    "Фото церкви": "Foto de la iglesia",
    "Волонтёрство": "Voluntariado",
    "Для молодёжи": "Para jóvenes",
    "Жизнь церкви": "Vida de la iglesia",
    "Как смотреть": "Cómo verlo",
    "Написать нам": "Escríbenos",
    "Наша история": "Nuestra historia",
    "Новые города": "Nuevas ciudades",
    "Первый визит": "Primera visita",
    "По календарю": "Según calendario",
    "Пожертвовать": "Donar",
    "Помощь людям": "Ayuda a las personas",
    "Прозрачность": "Transparencia",
    "Среда, 19:00": "Miércoles, 19:00",
    "Фото пастора": "Foto del pastor",
    "Фото события": "Foto del evento",
    "e-mail церкви": "e-mail de la iglesia",
    "Другие города": "Otras ciudades",
    "Живое общение": "Comunidad viva",
    "Как добраться": "Cómo llegar",
    "Открыть канал": "Abrir canal",
    "Открыть карту": "Abrir mapa",
    "Пожертвование": "Donación",
    "Пожертвования": "Donaciones",
    "Узнать больше": "Saber más",
    "Фото служения": "Foto del servicio",
    "Гостеприимство": "Hospitalidad",
    "Когда смотреть": "Cuándo verlo",
    "Молитва онлайн": "Oración en línea",
    "Онлайн-церковь": "Iglesia en línea",
    "Служение людям": "Servicio a las personas",
    "Суббота, 18:00": "Sábado, 18:00",
    "Частые вопросы": "Preguntas frecuentes",
    "Четверг, 19:00": "Jueves, 19:00",
    "Алексей Гапочка": "Alexey Gapochka",
    "Во что мы верим": "En qué creemos",
    "Где встречаемся": "Dónde nos reunimos",
    "Главная церковь": "Iglesia principal",
    "Дата уточняется": "Fecha por confirmar",
    "Домашние группы": "Grupos de casa",
    "Оставить заявку": "Dejar solicitud",
    "Оставьте заявку": "Deja tu solicitud",
    "По набору групп": "Según inscripción",
    "Служение онлайн": "Servicio en línea",
    "Смотреть онлайн": "Ver en línea",
    "Адрес уточняется": "Dirección por confirmar",
    "Библейская школа": "Escuela bíblica",
    "Время уточняется": "Hora por confirmar",
    "Смотреть события": "Ver eventos",
    "Церкви в Испании": "Iglesias en España",
    "Адреса уточняются": "Direcciones por confirmar",
    "Безопасная оплата": "Pago seguro",
    "Библия как основа": "La Biblia como base",
    "Карта Google Maps": "Mapa de Google Maps",
    "Миссия и ценности": "Misión y valores",
    "По договорённости": "Por acuerdo",
    "Поддержать Мадрид": "Apoyar Madrid",
    "События и новости": "Eventos y noticias",
    "Ближайшее служение": "Próximo servicio",
    "Воскресенье, 11:00": "Domingo, 11:00",
    "Зачем поддерживать": "Por qué apoyar",
    "Каждое воскресенье": "Cada domingo",
    "Как присоединиться": "Cómo unirse",
    "Лидеры направлений": "Líderes de áreas",
    "Молодёжная встреча": "Reunión de jóvenes",
    "Не только деньгами": "No solo con dinero",
    "О церкви и пасторе": "Sobre la iglesia y el pastor",
    "Подготовка лидеров": "Formación de líderes",
    "Подробнее о церкви": "Más sobre la iglesia",
    "Служения и встречи": "Servicios y reuniones",
    "Спланировать визит": "Planifica tu visita",
    "Телефон или e-mail": "Teléfono o e-mail",
    "Юридический адрес:": "Domicilio legal:",
    "адрес в Кампаньяре": "dirección en Campanar",
    "Воскресное служение": "Servicio dominical",
    "Зачем мы существуем": "Por qué existimos",
    "Кампаньяр, Валенсия": "Campanar, Valencia",
    "Когда мы собираемся": "Cuándo nos reunimos",
    "Место, где вас ждут": "Un lugar donde te esperan",
    "Молитвенная встреча": "Reunión de oración",
    "Назначение «Мадрид»": "Destino «Madrid»",
    "Поддержать служение": "Apoyar el ministerio",
    "Поддержите служение": "Apoya el ministerio",
    "Служения и обучение": "Servicios y formación",
    "Смотреть на YouTube": "Ver en YouTube",
    "Смотрите трансляцию": "Mira la transmisión",
    "Лагеря и конференции": "Campamentos y conferencias",
    "Люди, которые служат": "Personas que sirven",
    "Оставайтесь на связи": "Mantente en contacto",
    "По календарю событий": "Según el calendario de eventos",
    "Последние обновления": "Últimas novedades",
    "Другие способы помочь": "Otras formas de ayudar",
    "Маршрут в Google Maps": "Ruta en Google Maps",
    "Отчёты о жизни церкви": "Informes de la vida de la iglesia",
    "Помощь и волонтёрство": "Ayuda y voluntariado",
    "Хотите познакомиться?": "¿Quieres conocernos?",
    "Юридическое название:": "Nombre legal:",
    "Вопрос или комментарий": "Pregunta o comentario",
    "Лагерь или конференция": "Campamento o conferencia",
    "Присоединяйтесь к чату": "Únete al chat",
    "Узнать, как поддержать": "Cómo apoyar",
    "Юридическая информация": "Información legal",
    "Куда идут пожертвования": "A dónde van las donaciones",
    "Не можете прийти лично?": "¿No puedes venir en persona?",
    "Перейти к пожертвованию": "Ir a donar",
    "Приходите — мы вас ждём": "Ven — te esperamos",
    "Церковь «Слово Жизни» ·": "Iglesia «Palabra de Vida» ·",
    "Что происходит в церкви": "Qué pasa en la iglesia",
    "Как получить отчётность?": "¿Cómo obtener los informes?",
    "Объявления и приглашения": "Anuncios e invitaciones",
    "Рядом, где бы вы ни были": "Cerca, estés donde estés",
    "Не знаете, с чего начать?": "¿No sabes por dónde empezar?",
    "Партнёрам и пожертвования": "Colaboradores y donaciones",
    "Одна семья — разные города": "Una familia, diferentes ciudades",
    "Прямая трансляция служения": "Transmisión en directo del servicio",
    "Каждое воскресенье — вместе": "Cada domingo, juntos",
    "Можно ли смотреть в записи?": "¿Se puede ver en grabación?",
    "Найдите своё место в церкви": "Encuentra tu lugar en la iglesia",
    "полное название организации": "nombre completo de la organización",
    "Проповеди в записи на канале": "Predicaciones grabadas en el canal",
    "Как присоединиться к общению?": "¿Cómo unirse a la comunidad?",
    "Ближайшие и регулярные события": "Próximos eventos y eventos regulares",
    "Безопасно ли жертвовать онлайн?": "¿Es seguro donar en línea?",
    "Частые вопросы о пожертвованиях": "Preguntas frecuentes sobre donaciones",
    "Церковь «Слово Жизни» · Валенсия": "Iglesia «Palabra de Vida» · Valencia",
    "Воскресенье, 11:00 · Среда, 19:00": "Domingo, 11:00 · Miércoles, 19:00",
    "Детское служение во время встречи": "Servicio infantil durante la reunión",
    "Кампаньяр, Валенсия (точный адрес)": "Campanar, Valencia (dirección exacta)",
    "Можно ли поддержать именно Мадрид?": "¿Se puede apoyar específicamente Madrid?",
    "Новости церкви — пример публикации": "Noticias de la iglesia — publicación de ejemplo",
    "Нужна ли регистрация, чтобы смотреть?": "¿Hace falta registrarse para verlo?",
    "Онлайн-церковь — Слово Жизни, Валенсия": "Iglesia en línea — Palabra de Vida, Valencia",
    "Пастор церкви «Слово Жизни» в Валенсии": "Pastor de la iglesia «Palabra de Vida» en Valencia",
    "Поддержите церковь молитвой — это важно.": "Apoya a la iglesia con tu oración, es importante.",
    "Молимся вместе за церковь, семьи и город.": "Oramos juntos por la iglesia, las familias y la ciudad.",
    "События и новости — Слово Жизни, Валенсия": "Eventos y noticias — Palabra de Vida, Valencia",
    "О церкви и пасторе — Слово Жизни, Валенсия": "Sobre la iglesia y el pastor — Palabra de Vida, Valencia",
    "Церковь, где каждый может найти своё место": "Una iglesia donde cada uno encuentra su lugar",
    "Домашние группы и встречи, где вас услышат.": "Grupos de casa y reuniones donde te escuchan.",
    "Помощь, поддержка и участие в жизни города.": "Ayuda, apoyo y participación en la vida de la ciudad.",
    "Служения и обучение — Слово Жизни, Валенсия": "Servicios y formación — Palabra de Vida, Valencia",
    "В прямом эфире или в записи в удобное время.": "En directo o en grabación, cuando te venga bien.",
    "Узнайте о встречах и жизни церкви в Севилье.": "Conoce las reuniones y la vida de la iglesia en Sevilla.",
    "Особые события года для всей церкви и гостей.": "Eventos especiales del año para toda la iglesia y los invitados.",
    "Домашние группы, молодёжь, молитва и обучение.": "Grupos de casa, jóvenes, oración y formación.",
    "Встречи по домам для общения и изучения Библии.": "Reuniones en casas para convivir y estudiar la Biblia.",
    "Общайтесь и молитесь вместе с другими зрителями.": "Conversa y ora junto a otros espectadores.",
    "Партнёрам и пожертвования — Слово Жизни, Валенсия": "Colaboradores y donaciones — Palabra de Vida, Valencia",
    "Простое и честное учение о вере, надежде и любви.": "Enseñanza sencilla y honesta sobre la fe, la esperanza y el amor.",
    "Участие в жизни города и поддержка тех, кто рядом.": "Participación en la vida de la ciudad y apoyo a quienes están cerca.",
    "Напишите нам — поможем найти домашнюю группу рядом.": "Escríbenos: te ayudamos a encontrar un grupo de casa cerca.",
    "Общение, игры и разговоры о вере для молодых людей.": "Comunidad, juegos y conversaciones sobre la fe para jóvenes.",
    "Помогите на служениях, событиях и в служении людям.": "Ayuda en los servicios, eventos y en el servicio a las personas.",
    "Откройте дом для домашней группы или помогите гостям.": "Abre tu casa para un grupo de casa o ayuda a los invitados.",
    "Община в Сарагосе. Информация скоро появится на сайте.": "Comunidad en Zaragoza. La información aparecerá pronto en el sitio.",
    "Только по HTTPS, через действующую платёжную страницу.": "Solo por HTTPS, mediante una página de pago activa.",
    "Время указано для Испании. Проверьте свой часовой пояс.": "La hora es de España. Comprueba tu zona horaria.",
    "Мы свяжемся с вами и поможем спланировать первый визит.": "Nos pondremos en contacto y te ayudaremos a planificar tu primera visita.",
    "Наша главная церковь и дом для многих семей в Валенсии.": "Nuestra iglesia principal y hogar para muchas familias en Valencia.",
    "Поддержка семей и тех, кто оказался в трудной ситуации.": "Apoyo a familias y a quienes atraviesan una situación difícil.",
    "Поделитесь профессиональными навыками на пользу общине.": "Comparte tus habilidades profesionales en beneficio de la comunidad.",
    "Алексей Гапочка — проповедь и общее руководство церковью.": "Alexey Gapochka — predicación y dirección general de la iglesia.",
    "Прославление, проповедь, молитва и общение после встречи.": "Alabanza, predicación, oración y comunidad después de la reunión.",
    "Согласен(на) на обработку данных для ответа на обращение.": "Acepto el tratamiento de datos para responder a mi solicitud.",
    "Выберите сумму или укажите свою на странице пожертвований.": "Elige una cantidad o indica la tuya en la página de donaciones.",
    "Анонсы событий, служении и встреч с указанием даты и места.": "Anuncios de eventos, servicios y reuniones con fecha y lugar.",
    "Биографию и фотографию пастора согласуем с командой церкви.": "La biografía y la foto del pastor se acordarán con el equipo de la iglesia.",
    "Для Мадрида доступно отдельное назначение платежа «Мадрид».": "Para Madrid hay un destino de pago separado «Madrid».",
    "Встречи на побережье. Напишите нам, чтобы узнать расписание.": "Reuniones en la costa. Escríbenos para conocer el horario.",
    "Выберите сумму — или укажите свою на странице пожертвований.": "Elige una cantidad o indica la tuya en la página de donaciones.",
    "Церковь «Слово Жизни» в Валенсии — служения, общение, онлайн": "Iglesia «Palabra de Vida» en Valencia — servicios, comunidad, en línea",
    "Запуск и развитие церквей в Мадриде и других городах Испании.": "Puesta en marcha y desarrollo de iglesias en Madrid y otras ciudades de España.",
    "Команда, которая отвечает за встречи, музыку, детей и порядок.": "Equipo encargado de las reuniones, la música, los niños y el orden.",
    "Церковь на юге Испании. Свяжитесь с нами, чтобы узнать детали.": "Iglesia en el sur de España. Contáctanos para conocer los detalles.",
    "На рабочем сайте здесь будет встроенная карта с точным адресом.": "En el sitio final habrá aquí un mapa integrado con la dirección exacta.",
    "Прославление, проповедь и общение за чашкой кофе после встречи.": "Alabanza, predicación y comunidad con un café después de la reunión.",
    "Наши церкви — Валенсия, Мадрид, Севилья, Малага, Сарагоса, Салоу": "Nuestras iglesias — Valencia, Madrid, Sevilla, Málaga, Zaragoza, Salou",
    "Фотографии и рассказы о прошедших событиях, лагерях и служениях.": "Fotos y relatos de eventos, campamentos y servicios pasados.",
    "Время для тех, кто молод душой: общение, игры и разговоры о вере.": "Tiempo para los jóvenes de corazón: comunidad, juegos y charlas sobre la fe.",
    "Можно выбрать отдельное назначение для развития церкви в Мадриде.": "Se puede elegir un destino separado para el desarrollo de la iglesia en Madrid.",
    "Небольшие встречи по домам для общения, молитвы и изучения Библии.": "Pequeñas reuniones en casas para convivir, orar y estudiar la Biblia.",
    "Приходите помолиться друг за друга и за город — вместе мы сильнее.": "Ven a orar unos por otros y por la ciudad: juntos somos más fuertes.",
    "Встречи, поездки и дружба для молодых людей, которые ищут большего.": "Reuniones, viajes y amistad para jóvenes que buscan más.",
    "Здесь будет встроена трансляция (YouTube / Church Online Platform).": "Aquí se integrará la transmisión (YouTube / Church Online Platform).",
    "Молодая церковь в столице Испании. Следите за новостями и встречами.": "Iglesia joven en la capital de España. Sigue las novedades y reuniones.",
    "Расписание может меняться — точное время уточняйте у команды церкви.": "El horario puede cambiar: consulta la hora exacta con el equipo de la iglesia.",
    "Да, записи служений и проповедей публикуются на нашем YouTube-канале.": "Sí, las grabaciones de los servicios y predicaciones se publican en nuestro canal de YouTube.",
    "Наша главная церковь и дом для многих русскоязычных семей в Валенсии.": "Nuestra iglesia principal y hogar para muchas familias rusoparlantes en Valencia.",
    "Особые события года — время углубиться в Слово и провести его вместе.": "Eventos especiales del año: tiempo para profundizar en la Palabra y vivirlo juntos.",
    "Свяжитесь с нами — расскажем, как церковь отчитывается перед общиной.": "Contáctanos y te contamos cómo la iglesia rinde cuentas ante la comunidad.",
    "Обучение и наставничество для тех, кто готов служить и вести за собой.": "Formación y acompañamiento para quienes están dispuestos a servir y liderar.",
    "Напишите нам — подскажем, какое направление подойдёт вам и вашей семье.": "Escríbenos y te ayudamos a elegir el área que mejor encaje contigo y tu familia.",
    "Прототип. Пунктиром отмечены данные, которые нужно подтвердить у церкви.": "Prototipo. Con línea de puntos se marcan los datos que hay que confirmar con la iglesia.",
    "Коротко о главном. Полные формулировки вероучения согласуются с церковью.": "Lo esencial, en breve. Las formulaciones completas de la doctrina se acuerdan con la iglesia.",
    "Помещения, оборудование и организация служений, домашних групп и событий.": "Locales, equipamiento y organización de servicios, grupos de casa y eventos.",
    "Расписание и места встреч уточняйте у команды церкви — они могут меняться.": "Consulta horarios y lugares de reunión con el equipo de la iglesia: pueden cambiar.",
    "Форма — демонстрационная. На рабочем сайте заявки приходят команде церкви.": "Formulario de demostración. En el sitio final las solicitudes llegan al equipo de la iglesia.",
    "Систематическое изучение Писания для тех, кто хочет расти в понимании веры.": "Estudio sistemático de la Escritura para quienes quieren crecer en la comprensión de la fe.",
    "Спасение — дар Божьей благодати, который принимается верой в Иисуса Христа.": "La salvación es un don de la gracia de Dios que se recibe por la fe en Jesucristo.",
    "Историю церкви и год основания уточним у команды, чтобы указать точные факты.": "La historia y el año de fundación se confirmarán con el equipo para indicar datos exactos.",
    "Мы верим в единого Бога — Отца, Сына и Святого Духа, Творца и Спасителя мира.": "Creemos en un solo Dios: Padre, Hijo y Espíritu Santo, Creador y Salvador del mundo.",
    "Да. Пожертвования проходят через защищённую платёжную страницу церкви по HTTPS.": "Sí. Las donaciones se realizan a través de la página de pago segura de la iglesia por HTTPS.",
    "Публикации с датами, местом и фотографиями. Раздел обновляется командой церкви.": "Publicaciones con fechas, lugar y fotos. El equipo de la iglesia actualiza la sección.",
    "Совместные молитвенные встречи — время принести Богу свои нужды и благодарность.": "Reuniones de oración en común: tiempo para presentar a Dios necesidades y gratitud.",
    "Смотрите служения в прямом эфире и присоединяйтесь к общению из любой точки мира.": "Mira los servicios en directo y únete a la comunidad desde cualquier lugar del mundo.",
    "Пастор, служители и координаторы разных направлений — реальные люди, которые рядом.": "Pastor, servidores y coordinadores de distintas áreas: personas reales que están cerca.",
    "Церковь — это люди, а не здание. Мы вместе поклоняемся, растём и служим друг другу.": "La iglesia son las personas, no el edificio. Juntos adoramos, crecemos y nos servimos.",
    "Мы стремимся к прозрачности и отчитываемся перед общиной. Ниже — основные направления.": "Buscamos la transparencia y rendimos cuentas ante la comunidad. Abajo, las áreas principales.",
    "Библия — Слово Божье и основа нашей веры и жизни. Мы читаем её и стремимся жить по ней.": "La Biblia es la Palabra de Dios y la base de nuestra fe y vida. La leemos y procuramos vivir según ella.",
    "Демонстрационная кнопка. На рабочем сайте ведёт на защищённую платёжную страницу церкви.": "Botón de demostración. En el sitio final lleva a la página de pago segura de la iglesia.",
    "Приходите на служение или напишите нам — ответим на вопросы и поможем спланировать визит.": "Ven a un servicio o escríbenos: respondemos tus preguntas y te ayudamos a planificar la visita.",
    "Крещение — видимый знак веры и новой жизни во Христе, который совершается по вере человека.": "El bautismo es una señal visible de la fe y de la nueva vida en Cristo, que se realiza según la fe de la persona.",
    "Эти данные обязательны для проверки Google Ad Grants и будут заполнены реальными значениями.": "Estos datos son obligatorios para la verificación de Google Ad Grants y se rellenarán con valores reales.",
    "Помогать людям встретить Бога, расти в вере и жить по Его Слову — в церкви, семье и обществе.": "Ayudar a las personas a encontrar a Dios, crecer en la fe y vivir según Su Palabra, en la iglesia, la familia y la sociedad.",
    "Смотрите служения в прямом эфире и присоединяйтесь к общению из любой точки мира. Вы не одни.": "Mira los servicios en directo y únete a la comunidad desde cualquier lugar del mundo. No estás solo.",
    "В церкви есть место для каждого. Найдите направление, где вы сможете расти, общаться и служить.": "En la iglesia hay un lugar para cada uno. Encuentra un área donde puedas crecer, convivir y servir.",
    "От воскресных встреч до домашних групп и библейской школы — у нас есть пространство для каждого.": "Desde los servicios dominicales hasta los grupos de casa y la escuela bíblica: hay espacio para cada uno.",
    "Нет. Трансляцию можно смотреть свободно. Для общения в чате может понадобиться аккаунт платформы.": "No. La transmisión se puede ver libremente. Para el chat puede hacer falta una cuenta de la plataforma.",
    "Библия как основа, искреннее поклонение, забота друг о друге и служение городу, в котором мы живём.": "La Biblia como base, adoración sincera, cuidado mutuo y servicio a la ciudad donde vivimos.",
    "Да. На странице пожертвований доступно отдельное назначение «Мадрид», которое видно в учёте церкви.": "Sí. En la página de donaciones hay un destino separado «Madrid», visible en la contabilidad de la iglesia.",
    "«Слово Жизни» служит в нескольких городах Испании. Выберите свой, чтобы узнать адрес и время встреч.": "«Palabra de Vida» sirve en varias ciudades de España. Elige la tuya para conocer la dirección y el horario.",
    "Информация по городам добавляется по мере подтверждения. Если вашего города пока нет — напишите нам.": "La información de las ciudades se añade a medida que se confirma. Si tu ciudad aún no aparece, escríbenos.",
    "Обучение и наставничество для тех, кто готов брать ответственность и вести за собой другие служения.": "Formación y acompañamiento para quienes están dispuestos a asumir responsabilidad y liderar otros ministerios.",
    "Систематическое изучение Писания: книги Библии, основы веры и практические темы для повседневной жизни.": "Estudio sistemático de la Escritura: libros de la Biblia, fundamentos de la fe y temas prácticos para la vida diaria.",
    "Трансляции проходят на YouTube и в Church Online Platform. Расписание совпадает с воскресным служением.": "Las transmisiones son en YouTube y Church Online Platform. El horario coincide con el servicio dominical.",
    "Совместная молитва за церковь, семьи, город и нужды друг друга. Приходите помолиться и попросить молитвы.": "Oración en común por la iglesia, las familias, la ciudad y las necesidades mutuas. Ven a orar y a pedir oración.",
    "Точные даты и места уточняйте у команды. Здесь — структура раздела, которую церковь сможет обновлять сама.": "Consulta fechas y lugares exactos con el equipo. Esta es la estructura de la sección que la iglesia podrá actualizar por sí misma.",
    "«Слово Жизни» служит в разных городах Испании. Выберите город, чтобы узнать адрес, время встреч и контакты.": "«Palabra de Vida» sirve en varias ciudades de España. Elige una ciudad para conocer dirección, horario y contactos.",
    "Всё, что происходит в церкви: регулярные встречи, особые события и новости общины. Обновляет команда церкви.": "Todo lo que ocurre en la iglesia: reuniones regulares, eventos especiales y noticias de la comunidad. Lo actualiza el equipo de la iglesia.",
    "Русскоязычная евангельская церковь «Слово Жизни» в Валенсии. Вместе ищем Бога, растём в вере и служим людям.": "Iglesia evangélica rusoparlante «Palabra de Vida» en Valencia. Juntos buscamos a Dios, crecemos en la fe y servimos a las personas.",
    "Быть церковью, где каждый человек находит своё место, призвание и поддержку — независимо от языка и прошлого.": "Ser una iglesia donde cada persona encuentra su lugar, su llamada y apoyo, sin importar el idioma ni el pasado.",
    "Встречи для молодых людей: общение, игры, музыка и честные разговоры о вере и жизни. Здесь легко найти друзей.": "Reuniones para jóvenes: comunidad, juegos, música y conversaciones sinceras sobre la fe y la vida. Aquí es fácil hacer amigos.",
    "Не нужно быть «идеальным» и знать всё заранее. Приходите как есть, познакомьтесь с нами и задайте любые вопросы.": "No hace falta ser «perfecto» ni saberlo todo de antemano. Ven como eres, conócenos y haz cualquier pregunta.",
    "Напишите нам через WhatsApp или оставьте заявку на главной — мы поможем найти домашнюю группу или онлайн-встречу.": "Escríbenos por WhatsApp o deja una solicitud en la página principal: te ayudamos a encontrar un grupo de casa o una reunión en línea.",
    "Церковь зарегистрирована как религиозная организация в Испании. Реквизиты и отчётность предоставляются по запросу.": "La iglesia está registrada como organización religiosa en España. Los datos y los informes se facilitan a petición.",
    "«Слово Жизни» — это не здание, а люди. Мы вместе читаем Библию, молимся, служим друг другу и городу, в котором живём.": "«Palabra de Vida» no es un edificio, sino personas. Juntos leemos la Biblia, oramos, nos servimos y servimos a la ciudad donde vivimos.",
    "Небольшие встречи по домам, где можно ближе познакомиться, вместе помолиться и обсудить Писание в неформальной обстановке.": "Pequeñas reuniones en casas donde conocerse mejor, orar juntos y hablar de la Escritura de forma informal.",
    "Особые события года: выездные лагеря, конференции и встречи, где можно глубже погрузиться в Слово и провести время вместе.": "Eventos especiales del año: campamentos, conferencias y encuentros para profundizar en la Palabra y pasar tiempo juntos.",
    "Мы развиваем служение в Валенсии и открываем новые города. Ваша поддержка помогает церкви служить людям и делиться надеждой.": "Desarrollamos el ministerio en Valencia y abrimos nuevas ciudades. Tu apoyo ayuda a la iglesia a servir a las personas y compartir esperanza.",
    "«Мы хотим, чтобы каждый, кто приходит в церковь, почувствовал себя дома и встретил Бога — не абстрактно, а в реальной жизни».": "«Queremos que cada persona que llega a la iglesia se sienta en casa y encuentre a Dios, no de forma abstracta, sino en la vida real».",
    "Пожертвования проходят через защищённую платёжную страницу церкви. Вы можете выбрать сумму и, при желании, назначение платежа.": "Las donaciones se realizan a través de la página de pago segura de la iglesia. Puedes elegir la cantidad y, si quieres, el destino del pago.",
    "Здесь будет текст новости с фотографиями и датой. Команда церкви сможет добавлять публикации через админ-панель без программиста.": "Aquí irá el texto de la noticia con fotos y fecha. El equipo de la iglesia podrá añadir publicaciones desde el panel de administración sin programador.",
    "Мы — община людей, которые верят в Иисуса Христа и хотят жить этой верой каждый день. Рассказываем о нашей истории, миссии и людях.": "Somos una comunidad de personas que creen en Jesucristo y quieren vivir esa fe cada día. Te contamos nuestra historia, misión y personas.",
    "Мы — русскоязычная евангельская церковь в Валенсии. Собираемся каждую неделю, чтобы вместе искать Бога, расти в вере и поддерживать друг друга.": "Somos una iglesia evangélica rusoparlante en Valencia. Nos reunimos cada semana para buscar a Dios juntos, crecer en la fe y apoyarnos.",
    "Алексей служит пастором церкви в Валенсии. Его служение — это проповедь Слова, забота о людях и развитие церкви, в том числе в новых городах Испании.": "Alexey sirve como pastor de la iglesia en Valencia. Su ministerio es la predicación de la Palabra, el cuidado de las personas y el desarrollo de la iglesia, también en nuevas ciudades de España.",
    "Ваша поддержка помогает церкви развиваться, служить людям и открывать новые города. Пожертвования проходят через защищённую платёжную страницу церкви.": "Tu apoyo ayuda a la iglesia a crecer, servir a las personas y abrir nuevas ciudades. Las donaciones se realizan a través de la página de pago segura de la iglesia.",
    "Сегодня это церковь, где звучит русская речь, где рады детям и взрослым, где можно задать сложные вопросы и найти поддержку. Мы входим в семью церквей «Слово Жизни», которые служат в разных городах Испании.": "Hoy es una iglesia donde se habla ruso, donde se acoge a niños y adultos, donde se pueden plantear preguntas difíciles y encontrar apoyo. Formamos parte de la familia de iglesias «Palabra de Vida» que sirven en varias ciudades de España.",
    "Церковь «Слово Жизни» в Валенсии выросла из небольшой группы людей, которые собирались вместе, чтобы молиться и изучать Библию. Со временем к нам присоединялись семьи, студенты и те, кто недавно переехал в Испанию.": "La iglesia «Palabra de Vida» en Valencia nació de un pequeño grupo de personas que se reunían para orar y estudiar la Biblia. Con el tiempo se nos unieron familias, estudiantes y quienes acababan de mudarse a España.",
    "Метка показывает район Кампаньяр. Точный адрес уточняется — на рабочем сайте карта будет указывать на вход.": "El marcador indica el barrio de Campanar. La dirección exacta está por confirmar; en el sitio final el mapa señalará la entrada.",
    "Точки на карте показывают города; точные адреса уточняются и будут добавлены на рабочий сайт.": "Los puntos del mapa indican las ciudades; las direcciones exactas se confirmarán y se añadirán al sitio final.",
    "Карта церквей": "Mapa de iglesias",
    "Найдите церковь рядом": "Encuentra una iglesia cerca",
    "Введите город или выберите его в списке. Нажмите на город, чтобы увидеть его на карте.": "Escribe una ciudad o elígela en la lista. Pulsa una ciudad para verla en el mapa.",
    "Город не найден. Напишите нам — подскажем ближайшую церковь.": "Ciudad no encontrada. Escríbenos y te indicamos la iglesia más cercana.",
    "Телефон": "Teléfono",
    "Мессенджеры": "Mensajería",
    "Не нашли свой город?": "¿No encuentras tu ciudad?",
    "Напишите нам — расскажем о ближайшей церкви и поможем присоединиться.": "Escríbenos: te contamos cuál es la iglesia más cercana y te ayudamos a unirte.",
    "«Слово Жизни» служит в разных городах Испании. Найдите свой город на карте или в списке — с адресом, временем встреч и контактами.": "«Palabra de Vida» sirve en varias ciudades de España. Encuentra tu ciudad en el mapa o en la lista, con dirección, horario y contactos.",
    "«Слово Жизни» служит в разных городах Испании. Выберите город, чтобы узнать адрес, время встреч и контакты.": "«Palabra de Vida» sirve en varias ciudades de España. Elige una ciudad para conocer dirección, horario y contactos.",
    "Воскресенье, 11:00 · Кампаньяр, Валенсия": "Domingo, 11:00 · Campanar, Valencia",
    "Адрес уточняется · Время уточняется": "Dirección por confirmar · Hora por confirmar"
  };

  var ES_ATTR = {
    "Уточняется": "Por confirmar",
    "Язык сайта": "Idioma del sitio",
    "Открыть меню": "Abrir menú",
    "Номер уточняется": "Número por confirmar",
    "E-mail уточняется": "E-mail por confirmar",
    "Ссылка уточняется": "Enlace por confirmar",
    "Основная навигация": "Navegación principal",
    "Написать в WhatsApp": "Escribir por WhatsApp",
    "Написать в Telegram": "Escribir por Telegram",
    "Как к вам обращаться": "¿Cómo te llamas?",
    "Точный адрес уточняется": "Dirección exacta por confirmar",
    "WhatsApp (номер уточняется)": "WhatsApp (número por confirmar)",
    "Telegram (ссылка уточняется)": "Telegram (enlace por confirmar)",
    "Слово Жизни, Валенсия — на главную": "Palabra de Vida, Valencia — al inicio",
    "Ссылка на платёжную страницу уточняется": "Enlace a la página de pago por confirmar",
    "Например: планирую прийти в воскресенье с детьми": "Por ejemplo: pienso venir el domingo con niños",
    "Карта: как добраться до церкви в Валенсии": "Mapa: cómo llegar a la iglesia en Valencia",
    "Карта церквей": "Mapa de iglesias",
    "Поиск города": "Buscar ciudad",
    "Поиск города…": "Buscar ciudad…",
    "Карта: церковь в Валенсии": "Mapa: iglesia en Valencia",
    "Телефон": "Teléfono"
  };

  var originals = new WeakMap();
  var attrOriginals = new WeakMap();
  var titleOriginal = document.title;

  function translateTextNode(node, toEs) {
    var raw = node.nodeValue;
    if (!raw) return;
    var key = raw.trim();
    if (!key) return;
    if (toEs) {
      if (!originals.has(node)) originals.set(node, raw);
      if (Object.prototype.hasOwnProperty.call(ES, key)) {
        var lead = (raw.match(/^\s*/) || [""])[0];
        var trail = (raw.match(/\s*$/) || [""])[0];
        node.nodeValue = lead + ES[key] + trail;
      }
    } else if (originals.has(node)) {
      node.nodeValue = originals.get(node);
    }
  }

  function walkText(root, toEs) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    for (var i = 0; i < list.length; i++) {
      var p = list[i].parentNode;
      if (p && (p.nodeName === "SCRIPT" || p.nodeName === "STYLE")) continue;
      translateTextNode(list[i], toEs);
    }
  }

  function walkAttrs(root, toEs) {
    var els = root.querySelectorAll("[placeholder],[title],[aria-label],[alt]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var attrs = ["placeholder", "title", "aria-label", "alt"];
      for (var j = 0; j < attrs.length; j++) {
        var attr = attrs[j];
        var v = el.getAttribute(attr);
        if (v == null) continue;
        var key = v.trim();
        if (!key) continue;
        if (toEs) {
          if (!attrOriginals.has(el)) attrOriginals.set(el, {});
          var store = attrOriginals.get(el);
          if (!(attr in store)) store[attr] = v;
          if (Object.prototype.hasOwnProperty.call(ES_ATTR, key)) {
            el.setAttribute(attr, ES_ATTR[key]);
          }
        } else if (attrOriginals.has(el)) {
          var s = attrOriginals.get(el);
          if (attr in s) el.setAttribute(attr, s[attr]);
        }
      }
    }
  }

  function apply(lang) {
    var toEs = lang === "es";
    document.documentElement.lang = toEs ? "es" : "ru";
    walkText(document.body, toEs);
    walkAttrs(document.body, toEs);
    var tk = titleOriginal.trim();
    document.title = toEs ? (ES[tk] || titleOriginal) : titleOriginal;
    document.querySelectorAll(".lang button").forEach(function (b) {
      var isRu = b.textContent.trim().toUpperCase() === "RU";
      b.setAttribute("aria-pressed", (toEs ? !isRu : isRu) ? "true" : "false");
    });
    try { localStorage.setItem("wol-lang", lang); } catch (e) {}
  }

  function init() {
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        var isRu = b.textContent.trim().toUpperCase() === "RU";
        apply(isRu ? "ru" : "es");
      });
    });
    var saved = "ru";
    try { saved = localStorage.getItem("wol-lang") || "ru"; } catch (e) {}
    apply(saved === "es" ? "es" : "ru");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
