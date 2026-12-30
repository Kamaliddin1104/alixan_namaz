
    // =========================================================================
    // ЧАСТЬ 1: ПЕРЕВОДЫ И КОРРЕКТНЫЕ УЗБЕКСКИЕ ДАТЫ
    // =========================================================================
    const UZ_WEEKDAYS = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
    const UZ_MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
    const UZ_MONTHS_CAP = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];

    const TRANSLATIONS = {
      uz: {
        appTitle: "Namoz Vaqtlari",
        tabToday: "Bugun",
        tabQibla: "Qibla",
        tabCalendar: "Taqvim",
        tabSettings: "Sozlamalar",
        localTimeLabel: "Mahalliy vaqt:",
        nextLabel: "Keyingi namoz",
        countdownLabel: "Qolgan vaqt",
        favoritesHeading: "Sevimli shaharlar",
        favAdd: "Sevimlilarga",
        favSaved: "Sevimlilarda",
        favEmpty: "Hozircha sevimli shaharlar yoʻq. Yuqoridagi ☆ tugmasini bosing.",
        uzSelectLabel: "Oʻzbekiston shaharlari",
        worldSearchLabel: "Yoki dunyoning istalgan shahri",
        gpsBtnLabel: "Mening joylashuvim (GPS)",
        gpsLoading: "GPS koordinatalari aniqlanmoqda...",
        gpsDenied: "GPS ruxsati berilmadi yoki mavjud emas. Shaharni qoʻlda tanlang.",
        gpsCityName: "GPS joylashuv",
        cityPlaceholder: "Shahar (masalan, London)",
        countryPlaceholder: "Davlat (masalan, UK)",
        searchBtn: "Koʻrsatish",
        scheduleHeading: "Bugungi jadval",
        miniQiblaTitle: "Qibla yoʻnalishi",
        openQiblaBtn: "Kompasni ochish →",
        kmToKaaba: "km Kaʼbagacha",
        qiblaPageTitle: "Qibla kompasi",
        liveCompassOn: "Jonli kompasni yoqish",
        liveCompassActive: "Jonli kompas faol",
        sensorWaiting: "Telefoningizni tekis tuting va aylantiring...",
        sensorUnsupported: "Bu qurilmada kompas datchigi yoʻq — pastdagi slayderdan foydalaning.",
        sensorDenied: "Kompas datchigiga ruxsat berilmadi. Pastdagi slayder bilan sinab koʻring.",
        guidanceIdle: "Telefonda jonli kompasni yoqing yoki pastdagi slayder bilan burchakni tekshiring.",
        guidanceAligned: "Siz toʻgʻri Qiblaga qarab turibsiz!",
        guidanceRight: (deg) => `Oʻngga ${deg}° buriling ↻`,
        guidanceLeft: (deg) => `Chapga ${deg}° buriling ↺`,
        statHeadingLabel: "Yoʻnalishingiz",
        statQiblaLabel: "Qibla burchagi",
        statDistLabel: "Kaʼbagacha",
        manualSliderLabel: "Qoʻlda tekshirish (telefon burchagi)",
        qiblaHowto: "Telefonni gorizontal tuting va oltin Kaʼba belgisi tepa koʻrsatkichga toʻgʻri kelguncha aylaning.",
        compass: ["Sh", "Shq", "J", "Gʻ"],
        cardinals: ["Sh", "Sh-Shq", "Shq", "J-Shq", "J", "J-Gʻ", "Gʻ", "Sh-Gʻ"],
        calTitle: "Oylik taqvim",
        calLoading: "Oylik jadval yuklanmoqda...",
        calError: "Taqvimni yuklab boʻlmadi. Internet ulanishini tekshiring.",
        thDay: "Kun",
        headerCityBtn: "Shahar",
        cityModalTitle: "Shaharni tanlash",
        settingsLangTitle: "Ilova tili",
        settingsLangDesc: "Ilk ochilganda til telefon tizimiga qarab avtomatik tanlanadi.",
        settingsThemeTitle: "Koʻrinish mavzusi",
        settingsThemeDesc: "Oʻzingizga qulay boʻlgan yorugʻ yoki qorongʻi rejimni tanlang.",
        themeLight: "Yorugʻ",
        themeDark: "Qorongʻi",
        settingsBgTitle: "Tovlanuvchi fon rangi",
        bgGold: "Oltin",
        bgTeal: "Toʻlqin",
        bgSlate: "Grafit",
        bgSapphire: "Safir",
        settingsCalcTitle: "Hisoblash sozlamalari",
        settingsCalcDesc: "Bu sozlamalar bugungi jadval va oylik taqvimga birdek qoʻllaniladi.",
        methodSelectLabel: "Hisoblash usuli",
        schoolSelectLabel: "Mazhab (Asr uchun)",
        settingsSoundTitle: "Ovozli eslatma",
        settingsSoundDesc: "Taymer 00:00:00 ga yetganda qisqa mayin signal chalinadi (sahifa ochiq boʻlsa).",
        soundOn: "Yoqilgan",
        soundOff: "Oʻchirilgan",
        soundTest: "Signalni sinash",
        qiblaGpsAuto: "Aniq Qibla uchun GPS koordinatalari olinmoqda...",
        loading: "Yuklanmoqda...",
        fallbackStatus: "Internet yoʻq. Saqlangan jadval koʻrsatilmoqda.",
        errorCity: "Bu shahar topilmadi. Nomini ingliz tilida yozib koʻring.",
        footerText: "Aladhan API · 2026 Made by Alixan",
        bugLabel: "Xatolik haqida xabar berish · tg:",
        ramadanTitle: "Ramazon rejimi",
        ramadanStatusPre: "Saharlik tugashigacha vaqt bor",
        ramadanStatusFast: "Roʻza davom etmoqda",
        ramadanStatusDone: "Iftor vaqti kirdi — roʻzangiz qabul boʻlsin!",
        ramadanDuration: (h, m) => `Roʻza: ${h} s ${m} d`,
        suhurLabel: "Saharlik (oxiri)",
        imsakPrefix: "Imsak:",
        iftarLabel: "Iftorlik (Shom)",
        iftarSub: "Ogʻiz ochish",
        ramadanCdToSuhur: "Saharlik tugashigacha",
        ramadanCdToIftar: "Iftorlikkacha",
        ramadanCdNextSuhur: "Keyingi saharlikkacha",
        ramadanBarStart: "Bomdod",
        ramadanBarEnd: "Shom",
        ramadanDuasLabel: "Saharlik va Iftorlik duolari",
        duaSuhurTitle: "Saharlik (Niyat) duosi",
        duaSuhurTranslit: "Navaytu an asuma sovma shahri ramazona minal fajri ilal magʻribi, xolisan lillahi taʼala. Allohu akbar.",
        duaSuhurMean: "Ramazon oyining roʻzasini subhdan to kun botguncha tutmoqni niyat qildim. Xolis Alloh uchun. Alloh buyukdir.",
        duaIftarTitle: "Iftorlik (ogʻiz ochish) duosi",
        duaIftarTranslit: "Allohumma laka sumtu va bika amantu va aʼlayka tavakkaltu va aʼla rizqika aftartu.",
        duaIftarMean: "Ey Alloh, Senga imon keltirib, Sen uchun roʻza tutdim, Senga tavakkal qildim va Sening rizqing bilan ogʻiz ochdim.",
        calModePrayer: "Namoz",
        calModeRamadan: "Saharlik va Iftor",
        thImsak: "Imsak",
        thFasting: "Roʻza",
        settingsRamadanTitle: "Ramazon rejimi (Saharlik va Iftor)",
        settingsRamadanDesc: "«Avto» rejimida karta Ramazon oyida oʻzi yoqiladi. Nafl roʻza yoki tekshirish uchun istalgan vaqt yoqishingiz mumkin.",
        ramadanAuto: "Avto",
        ramadanOn: "Yoqilgan",
        ramadanOff: "Oʻchirilgan",
        tomorrowSuffix: "(ertaga)",
        prayersShort: { Fajr: "Bomdod", Sunrise: "Quyosh", Dhuhr: "Peshin", Asr: "Asr", Maghrib: "Shom", Isha: "Xufton" },
        prayers: { Fajr: "Bomdod", Sunrise: "Quyosh", Dhuhr: "Peshin", Asr: "Asr", Maghrib: "Shom", Isha: "Xufton" },
        schools: { "1": "Hanafiy", "0": "Shofeʼiy / boshqa" },
        countryUz: "Oʻzbekiston",
        locale: "uz-UZ"
      },
      ru: {
        appTitle: "Время Намаза",
        tabToday: "Сегодня",
        tabQibla: "Кибла",
        tabCalendar: "Календарь",
        tabSettings: "Настройки",
        localTimeLabel: "Местное время:",
        nextLabel: "Следующий намаз",
        countdownLabel: "До наступления",
        favoritesHeading: "Избранные города",
        favAdd: "В избранное",
        favSaved: "В избранном",
        favEmpty: "Пока нет избранных городов. Нажмите ☆ выше, чтобы сохранить.",
        uzSelectLabel: "Города Узбекистана",
        worldSearchLabel: "Или любой город мира",
        gpsBtnLabel: "Моё местоположение (GPS)",
        gpsLoading: "Определяем ваши координаты...",
        gpsDenied: "Доступ к GPS запрещен или недоступен. Выберите город вручную.",
        gpsCityName: "По GPS",
        cityPlaceholder: "Город (напр. London)",
        countryPlaceholder: "Страна (напр. UK)",
        searchBtn: "Показать",
        scheduleHeading: "Расписание на сегодня",
        miniQiblaTitle: "Направление Киблы",
        openQiblaBtn: "Открыть компас →",
        kmToKaaba: "км до Каабы",
        qiblaPageTitle: "Компас Киблы",
        liveCompassOn: "Включить живой компас",
        liveCompassActive: "Живой компас включен",
        sensorWaiting: "Держите телефон ровно и медленно поворачивайтесь...",
        sensorUnsupported: "В этом устройстве нет датчика компаса — используйте ползунок ниже.",
        sensorDenied: "Доступ к датчику компаса запрещен. Можно проверить вручную ниже.",
        guidanceIdle: "Включите живой компас на телефоне или покрутите ползунок ниже.",
        guidanceAligned: "Вы смотрите прямо на Киблу!",
        guidanceRight: (deg) => `Повернитесь вправо на ${deg}° ↻`,
        guidanceLeft: (deg) => `Повернитесь влево на ${deg}° ↺`,
        statHeadingLabel: "Ваш курс",
        statQiblaLabel: "Угол Киблы",
        statDistLabel: "До Каабы",
        manualSliderLabel: "Ручная проверка (поворот телефона)",
        qiblaHowto: "Держите телефон горизонтально и поворачивайтесь, пока золотая иконка Каабы не совпадет с верхним указателем.",
        compass: ["С", "В", "Ю", "З"],
        cardinals: ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"],
        calTitle: "Календарь на месяц",
        calLoading: "Загружаем расписание на месяц...",
        calError: "Не удалось загрузить календарь. Проверьте подключение к интернету.",
        thDay: "День",
        headerCityBtn: "Город",
        cityModalTitle: "Выбор города",
        settingsLangTitle: "Язык приложения",
        settingsLangDesc: "При первом запуске язык выбирается автоматически по системе телефона.",
        settingsThemeTitle: "Тема оформления",
        settingsThemeDesc: "Переключайте светлый или темный режим, как вам удобнее.",
        themeLight: "Светлая",
        themeDark: "Темная",
        settingsBgTitle: "Оттенок переливающегося фона",
        bgGold: "Золото",
        bgTeal: "Волна",
        bgSlate: "Графит",
        bgSapphire: "Сапфир",
        settingsCalcTitle: "Параметры расчета",
        settingsCalcDesc: "Эти настройки применяются и к сегодняшнему расписанию, и к календарю на месяц.",
        methodSelectLabel: "Метод расчета",
        schoolSelectLabel: "Мазхаб (для Асра)",
        settingsSoundTitle: "Звуковой сигнал",
        settingsSoundDesc: "Короткий мягкий сигнал, когда таймер доходит до 00:00:00 (если вкладка открыта).",
        soundOn: "Вкл",
        soundOff: "Выкл",
        soundTest: "Проверить сигнал",
        qiblaGpsAuto: "Определяем точную геолокацию для Киблы...",
        loading: "Загрузка...",
        fallbackStatus: "Нет связи. Показано сохранённое расписание.",
        errorCity: "Город не найден. Попробуйте ввести название на английском.",
        footerText: "Aladhan API · 2026 Made by Alixan",
        bugLabel: "Сообщить об ошибке · tg:",
        ramadanTitle: "Режим Рамадана",
        ramadanStatusPre: "Идет время Сухура",
        ramadanStatusFast: "Пост продолжается",
        ramadanStatusDone: "Ифтар наступил — да примет Аллах ваш пост",
        ramadanDuration: (h, m) => `Пост: ${h} ч ${m} мин`,
        suhurLabel: "Сухур (окончание)",
        imsakPrefix: "Имсак:",
        iftarLabel: "Ифтар (Магриб)",
        iftarSub: "Разговение",
        ramadanCdToSuhur: "До окончания Сухура",
        ramadanCdToIftar: "До Ифтара",
        ramadanCdNextSuhur: "До следующего Сухура",
        ramadanBarStart: "Фаджр",
        ramadanBarEnd: "Магриб",
        ramadanDuasLabel: "Дуа на Сухур и Ифтар",
        duaSuhurTitle: "Намерение на Сухур (Ният)",
        duaSuhurTranslit: "Навайту ан асума савма шахри рамадана минал-фаджри илал-магриби, халисан лиллахи тааля. Аллаху акбар.",
        duaSuhurMean: "Я вознамерился держать пост месяца Рамадан от рассвета до заката, искренне ради Всевышнего Аллаха. Аллах Велик.",
        duaIftarTitle: "Дуа на Ифтар (разговение)",
        duaIftarTranslit: "Аллахумма ляка сумту ва бика аманту ва аляйка таваккальту ва аля ризкика афтарту.",
        duaIftarMean: "О Аллах, ради Тебя я постился, в Тебя уверовал, на Тебя уповал и Твоим уделом разговелся.",
        calModePrayer: "Намаз",
        calModeRamadan: "Сухур и Ифтар",
        thImsak: "Имсак",
        thFasting: "Пост",
        settingsRamadanTitle: "Режим Рамадана (Сухур и Ифтар)",
        settingsRamadanDesc: "В режиме «Авто» карточка включается сама в месяц Рамадан. Можно включить вручную в любой день для добровольного поста.",
        ramadanAuto: "Авто",
        ramadanOn: "Вкл",
        ramadanOff: "Выкл",
        tomorrowSuffix: "(завтра)",
        prayersShort: { Fajr: "Фаджр", Sunrise: "Восход", Dhuhr: "Зухр", Asr: "Аср", Maghrib: "Магриб", Isha: "Иша" },
        prayers: { Fajr: "Фаджр (Бомдод)", Sunrise: "Восход", Dhuhr: "Зухр (Пешин)", Asr: "Аср", Maghrib: "Магриб (Шом)", Isha: "Иша (Хуфтон)" },
        schools: { "1": "Ханафитский", "0": "Шафиитский / др." },
        countryUz: "Узбекистан",
        locale: "ru-RU"
      },
      en: {
        appTitle: "Prayer Times",
        tabToday: "Today",
        tabQibla: "Qibla",
        tabCalendar: "Calendar",
        tabSettings: "Settings",
        localTimeLabel: "Local time:",
        nextLabel: "Next prayer",
        countdownLabel: "Time remaining",
        favoritesHeading: "Favorite cities",
        favAdd: "Save",
        favSaved: "Saved",
        favEmpty: "No favorite cities yet. Tap ☆ above to save the current city.",
        uzSelectLabel: "Cities in Uzbekistan",
        worldSearchLabel: "Or any city worldwide",
        gpsBtnLabel: "Use my location (GPS)",
        gpsLoading: "Detecting your GPS location...",
        gpsDenied: "GPS permission was denied or unavailable. Please pick a city manually.",
        gpsCityName: "GPS location",
        cityPlaceholder: "City (e.g. London)",
        countryPlaceholder: "Country (e.g. UK)",
        searchBtn: "Show",
        scheduleHeading: "Today's schedule",
        miniQiblaTitle: "Qibla direction",
        openQiblaBtn: "Open compass →",
        kmToKaaba: "km to Kaaba",
        qiblaPageTitle: "Qibla Compass",
        liveCompassOn: "Enable live compass",
        liveCompassActive: "Live compass active",
        sensorWaiting: "Hold your phone flat and slowly rotate...",
        sensorUnsupported: "No compass sensor detected on this device — use the slider below.",
        sensorDenied: "Compass permission was denied. You can test manually using the slider below.",
        guidanceIdle: "Enable the live compass on your phone or drag the slider below to preview.",
        guidanceAligned: "You are facing the Qibla!",
        guidanceRight: (deg) => `Turn right ${deg}° ↻`,
        guidanceLeft: (deg) => `Turn left ${deg}° ↺`,
        statHeadingLabel: "Your heading",
        statQiblaLabel: "Qibla angle",
        statDistLabel: "To Kaaba",
        manualSliderLabel: "Manual preview (phone rotation)",
        qiblaHowto: "Hold your phone flat and rotate until the golden Kaaba icon lines up with the top marker.",
        compass: ["N", "E", "S", "W"],
        cardinals: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
        calTitle: "Monthly calendar",
        calLoading: "Loading monthly schedule...",
        calError: "Could not load the calendar. Please check your internet connection.",
        thDay: "Day",
        headerCityBtn: "City",
        cityModalTitle: "Choose city",
        settingsLangTitle: "App language",
        settingsLangDesc: "On first launch, the app picks your device language automatically.",
        settingsThemeTitle: "Appearance theme",
        settingsThemeDesc: "Switch between light and dark mode whenever you like.",
        themeLight: "Light",
        themeDark: "Dark",
        settingsBgTitle: "Ambient background style",
        bgGold: "Gold",
        bgTeal: "Wave",
        bgSlate: "Slate",
        bgSapphire: "Sapphire",
        settingsCalcTitle: "Calculation settings",
        settingsCalcDesc: "Applied to both today's schedule and the monthly calendar.",
        methodSelectLabel: "Calculation method",
        schoolSelectLabel: "Madhhab (for Asr)",
        settingsSoundTitle: "Sound alert",
        settingsSoundDesc: "Plays a soft chime when the countdown hits 00:00:00 while this tab is open.",
        soundOn: "On",
        soundOff: "Off",
        soundTest: "Test chime",
        qiblaGpsAuto: "Detecting exact GPS location for Qibla...",
        loading: "Loading...",
        fallbackStatus: "Offline. Showing the saved schedule.",
        errorCity: "City not found. Try entering the city and country in English.",
        footerText: "Aladhan API · 2026 Made by Alixan",
        bugLabel: "Report an issue · tg:",
        ramadanTitle: "Ramadan Mode",
        ramadanStatusPre: "Suhoor window is open",
        ramadanStatusFast: "Fasting in progress",
        ramadanStatusDone: "Iftar time — may Allah accept your fast",
        ramadanDuration: (h, m) => `Fast: ${h}h ${m}m`,
        suhurLabel: "Suhoor ends (Fajr)",
        imsakPrefix: "Imsak:",
        iftarLabel: "Iftar (Maghrib)",
        iftarSub: "Break fast",
        ramadanCdToSuhur: "Until Suhoor ends",
        ramadanCdToIftar: "Until Iftar",
        ramadanCdNextSuhur: "Until next Suhoor",
        ramadanBarStart: "Fajr",
        ramadanBarEnd: "Maghrib",
        ramadanDuasLabel: "Suhoor & Iftar Duas",
        duaSuhurTitle: "Suhoor Intention (Niyyah)",
        duaSuhurTranslit: "Nawaytu an asuma sawma shahri ramadana minal-fajri ilal-maghribi, khalisan lillahi ta'ala. Allahu akbar.",
        duaSuhurMean: "I intend to fast the month of Ramadan from dawn until sunset, sincerely for Allah Almighty. Allah is the Greatest.",
        duaIftarTitle: "Iftar Dua (Breaking Fast)",
        duaIftarTranslit: "Allahumma laka sumtu wa bika amantu wa 'alayka tawakkaltu wa 'ala rizqika aftartu.",
        duaIftarMean: "O Allah, for You I have fasted, in You I believe, in You I put my trust, and with Your provision I break my fast.",
        calModePrayer: "Prayers",
        calModeRamadan: "Suhoor & Iftar",
        thImsak: "Imsak",
        thFasting: "Fast",
        settingsRamadanTitle: "Ramadan Mode (Suhoor & Iftar)",
        settingsRamadanDesc: "In Auto mode, the card appears automatically during Ramadan. Turn it On anytime for voluntary fasts or preview.",
        ramadanAuto: "Auto",
        ramadanOn: "On",
        ramadanOff: "Off",
        tomorrowSuffix: "(tomorrow)",
        prayersShort: { Fajr: "Fajr", Sunrise: "Sunrise", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" },
        prayers: { Fajr: "Fajr", Sunrise: "Sunrise", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" },
        schools: { "1": "Hanafi", "0": "Shafi'i / Standard" },
        countryUz: "Uzbekistan",
        locale: "en-GB"
      }
    };

    const CALC_METHODS = [
      { id: "auto", uz: "Avto", ru: "Авто (Узбекистан 15°/15°, иначе MWL)", en: "Auto (Uzbekistan 15°/15°, else MWL)" },
      { id: "uz", uz: "Oʻzbekiston (15°/15°)", ru: "Узбекистан (15°/15°)", en: "Uzbekistan (15°/15°)" },
      { id: "3", uz: "MWL (Jahon Islom Ligasi)", ru: "MWL (Всемирная исламская лига)", en: "Muslim World League (MWL)" },
      { id: "13", uz: "Diyanet (Turkiya)", ru: "Diyanet (Турция)", en: "Diyanet (Turkey)" },
      { id: "14", uz: "Rossiya DUM", ru: "ДУМ России", en: "Russia (SAM)" },
      { id: "4", uz: "Umm al-Qura (Makka)", ru: "Умм аль-Кура (Мекка)", en: "Umm Al-Qura (Makkah)" },
      { id: "2", uz: "ISNA (Shimoliy Amerika)", ru: "ISNA (Сев. Америка)", en: "ISNA (North America)" },
      { id: "5", uz: "Misr (Egyptian)", ru: "Египетское управление", en: "Egyptian Authority" },
      { id: "1", uz: "Karachi (Pokiston)", ru: "Карачи (Пакистан)", en: "Karachi (Pakistan)" }
    ];

    const UZ_CITIES = [
      { id: "Tashkent", lat: 41.2995, lng: 69.2401, country: "Uzbekistan", uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
      { id: "Samarkand", lat: 39.6542, lng: 66.9597, country: "Uzbekistan", uz: "Samarqand", ru: "Самарканд", en: "Samarkand" },
      { id: "Bukhara", lat: 39.7747, lng: 64.4286, country: "Uzbekistan", uz: "Buxoro", ru: "Бухара", en: "Bukhara" },
      { id: "Andijan", lat: 40.7821, lng: 72.3442, country: "Uzbekistan", uz: "Andijon", ru: "Андижан", en: "Andijan" },
      { id: "Namangan", lat: 40.9983, lng: 71.6726, country: "Uzbekistan", uz: "Namangan", ru: "Наманган", en: "Namangan" },
      { id: "Fergana", lat: 40.3864, lng: 71.7864, country: "Uzbekistan", uz: "Fargʻona", ru: "Фергана", en: "Fergana" },
      { id: "Nukus", lat: 42.4531, lng: 59.6103, country: "Uzbekistan", uz: "Nukus", ru: "Нукус", en: "Nukus" },
      { id: "Khiva", lat: 41.3783, lng: 60.3639, country: "Uzbekistan", uz: "Xiva", ru: "Хива", en: "Khiva" },
      { id: "Karshi", lat: 38.8606, lng: 65.7891, country: "Uzbekistan", uz: "Qarshi", ru: "Карши", en: "Karshi" },
      { id: "Termez", lat: 37.2242, lng: 67.2783, country: "Uzbekistan", uz: "Termiz", ru: "Термез", en: "Termez" }
    ];

    const PRAYER_KEYS = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
    
    const KAABA_LAT = 21.4225;
    const KAABA_LNG = 39.8262;

    // =========================================================================
    // ЧАСТЬ 2: СОСТОЯНИЕ И ХРАНИЛИЩЕ
    // =========================================================================
        function detectSystemLang() {
      const candidates = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];
      for (const code of candidates) {
        const lower = String(code).toLowerCase();
        if (lower.startsWith("uz")) return "uz";
        if (lower.startsWith("ru")) return "ru";
        if (lower.startsWith("en")) return "en";
      }
      return "en";
    }
    function loadSaved(key, fallback) {
      try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
    }
    function saveValue(key, value) {
      try { localStorage.setItem(key, value); } catch (e) {}
    }
    function loadFavorites() {
      try {
        const raw = localStorage.getItem("namaz_favorites");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed.filter((f) => f && typeof f.city === "string" && typeof f.country === "string");
        }
      } catch (e) {}
      return [{ city: "Tashkent", country: "Uzbekistan" }];
    }
    function saveFavorites() {
      saveValue("namaz_favorites", JSON.stringify(state.favorites));
    }

    const initialNow = new Date();
    const state = {
      activeTab: "today",
      theme: loadSaved("namaz_theme", "light"),
      soundEnabled: loadSaved("namaz_sound", "0") === "1",
      ramadanMode: loadSaved("namaz_ramadan_mode", "auto"),
      hijriMonthNum: 0,
      calMode: loadSaved("namaz_cal_mode", "prayer"),
      qiblaGpsAttempted: false,
      lastAlertKey: "",
      lang: loadSaved("namaz_lang", detectSystemLang()),
      city: loadSaved("namaz_city", "Tashkent"),
      country: loadSaved("namaz_country", "Uzbekistan"),
      method: loadSaved("namaz_method", "auto"),
      school: loadSaved("namaz_school", "1"),
      timezone: loadSaved("namaz_timezone", "Asia/Tashkent"),
      lat: Number(loadSaved("namaz_lat", "41.2995")) || 41.2995,
      lng: Number(loadSaved("namaz_lng", "69.2401")) || 69.2401,
      isGpsMode: false,
      favorites: loadFavorites(),
      timings: null,
      hijri: "",
      gregorian: "",
      isFallback: false, shownKey: "", qiblaPos: null, dayKey: "",
      calYear: initialNow.getFullYear(),
      calMonth: initialNow.getMonth() + 1,
      calDays: [],
      calLoadedKey: "",
      countdownTimer: null,
      // Состояние живого компаса
      liveCompassActive: false,
      liveHeading: 0,
      hasSensorReading: false,
      wasAligned: false,
      orientationListener: null
    };

    if (!TRANSLATIONS[state.lang]) state.lang = detectSystemLang();
    if (!CALC_METHODS.some((m) => m.id === state.method)) state.method = "auto";
    if (!["0", "1"].includes(state.school)) state.school = "1";
    try { new Intl.DateTimeFormat("en", { timeZone: state.timezone }); } catch (e) { state.timezone = "Asia/Tashkent"; }

    function applyTheme() {
      document.documentElement.classList.toggle("dark", state.theme === "dark");
      document.querySelectorAll(".theme-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.theme === state.theme);
      });
    }

    let audioCtx;
    function getAudio() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = audioCtx || new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }
    document.addEventListener("pointerdown", () => { if (state.soundEnabled) getAudio(); });

    function playSoftChime() {
      try {
        const ctx = getAudio();
        if (!ctx) return;
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          const start = ctx.currentTime + i * 0.22;
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.6);
        });
      } catch (e) {}
    }


    function favKey(city, country) {
      return `${String(city).trim().toLowerCase()}|${String(country).trim().toLowerCase()}`;
    }

    function isCurrentFavorite() {
      if (state.isGpsMode) return false;
      const target = favKey(state.city, state.country);
      return state.favorites.some((f) => favKey(f.city, f.country) === target);
    }

    // =========================================================================
    // ЧАСТЬ 3: ЗАГРУЗКА ДАННЫХ (Aladhan API)
    // =========================================================================
    function cleanTime(raw) {
      return String(raw || "").split(" ")[0].slice(0, 5);
    }
    const API = "https://api.aladhan.com/v1";
    async function getJson(url) {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }
    function calcParams(pos, country) {
      // для GPS Узбекистан определяется грубой рамкой координат
      const inUz = country === null
        ? pos.lat > 37 && pos.lat < 45.6 && pos.lng > 56 && pos.lng < 73.2
        : country.toLowerCase() === "uzbekistan";
      const m = state.method === "auto" ? (inUz ? "uz" : "3") : state.method;
      const method = m === "uz" ? "method=99&methodSettings=15,null,15" : `method=${encodeURIComponent(m)}`;
      return `${method}&school=${encodeURIComponent(state.school)}`;
    }
    async function resolvePlace(city, country) {
      const c = city.toLowerCase(), k = country.toLowerCase();
      const uz = UZ_CITIES.find((x) => x.id.toLowerCase() === c && k === "uzbekistan");
      if (uz) return { lat: uz.lat, lng: uz.lng };
      const geoKey = "namaz_geo:" + favKey(city, country);
      try { const g = JSON.parse(loadSaved(geoKey, "null")); if (g) return g; } catch (e) {}
      const lang = state.lang === "ru" ? "ru" : "en";
      const json = await getJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=20&language=${lang}`);
      const code = { uk: "gb", usa: "us", uae: "ae" }[k] || k;
      const hit = (json.results || []).find((r) => String(r.country).toLowerCase() === k || String(r.country_code).toLowerCase() === code);
      if (!hit) throw new Error("CITY");
      const pos = { lat: hit.latitude, lng: hit.longitude };
      saveValue(geoKey, JSON.stringify(pos));
      return pos;
    }
    async function fetchMonth(year, month, pos, country) {
      const json = await getJson(`${API}/calendar/${year}/${month}?latitude=${pos.lat}&longitude=${pos.lng}&${calcParams(pos, country)}`);
      if (json.code !== 200 || !Array.isArray(json.data) || !json.data.length) throw new Error("API");
      return json.data;
    }
    function findToday(data) {
      const p = getDatePartsInTimezone(data[0].meta.timezone);
      return data.find((d) => {
        const g = d.date.gregorian;
        return Number(g.day) === p.day && Number(g.month.number) === p.month && Number(g.year) === p.year;
      });
    }

    function readCache() {
      try {
        const c = JSON.parse(loadSaved("namaz_cache2", "[]"));
        return Array.isArray(c) ? c : [];
      } catch (e) { return []; }
    }
    function writeCache(key, pos, days) {
      const data = days.map(({ timings, date: { gregorian: g, hijri: h }, meta }) => ({
        timings,
        date: {
          gregorian: { day: g.day, year: g.year, month: { number: g.month.number } },
          hijri: h && { day: h.day, year: h.year, month: { en: h.month.en, number: h.month.number } }
        },
        meta: { timezone: meta.timezone }
      }));
      const rest = readCache().filter((c) => c.key !== key);
      saveValue("namaz_cache2", JSON.stringify([{ key, pos, data }, ...rest].slice(0, 12)));
    }

    let loadSeq = 0;
    async function loadTimings(city, country, gps) {
      const my = ++loadSeq;
      const t = TRANSLATIONS[state.lang];
      const key = gps ? `gps:${gps.lat.toFixed(2)},${gps.lng.toFixed(2)}` : favKey(city, country);
      const cacheKey = `${key}:${state.method}:${state.school}`;
      let data, pos, offline = false, error;
      showStatus(t.loading, "info");
      try {
        pos = gps || await resolvePlace(city, country);
        let p = getDatePartsInTimezone(state.timezone);
        data = await fetchMonth(p.year, p.month, pos, gps ? null : country);
        if (!findToday(data)) {
          p = getDatePartsInTimezone(data[0].meta.timezone);
          data = await fetchMonth(p.year, p.month, pos, gps ? null : country);
        }
        writeCache(cacheKey, pos, data);
        const now = getDatePartsInTimezone(data[0].meta.timezone);
        if (now.day >= 20) {
          const month = data;
          fetchMonth(now.month === 12 ? now.year + 1 : now.year, (now.month % 12) + 1, pos, gps ? null : country)
            .then((next) => writeCache(cacheKey, pos, month.concat(next)))
            .catch(() => {});
        }
      } catch (e) {
        error = e;
        try {
          const c = readCache().find((x) => x.key === cacheKey);
          if (c) { data = c.data; pos = c.pos; offline = true; }
        } catch (_) {}
      }
      if (my !== loadSeq) return;
      const today = data && findToday(data);
      if (!today) {
        if (key === state.shownKey) {
          state.timings = null;
          renderAll();
          document.getElementById("next-prayer-name").textContent = "—";
          document.getElementById("next-prayer-time").textContent = "--:--";
          document.getElementById("countdown-value").textContent = "--:--:--";
        }
        showStatus(error && error.message === "CITY" ? t.errorCity : t.calError, "error");
        return;
      }
      applyApiData(today, pos, city, country, Boolean(gps), key, offline);
    }

    function applyApiData(day, pos, city, country, isGps, key, offline) {
      const r = day.timings;
      state.timings = {};
      ["Imsak", ...PRAYER_KEYS].forEach((k) => { state.timings[k] = cleanTime(r[k] || r.Fajr); });
      const h = day.date.hijri;
      state.hijri = h ? `${h.day} ${h.month.en} ${h.year} AH` : "";
      state.hijriMonthNum = h ? Number(h.month.number) : 0;
      state.timezone = day.meta.timezone || "UTC";
      if (key !== state.shownKey) state.qiblaPos = null;
      Object.assign(state, { lat: pos.lat, lng: pos.lng, city, country, isGpsMode: isGps, isFallback: offline, shownKey: key, calLoadedKey: "", calDays: [] });
      saveValue("namaz_lat", String(pos.lat));
      saveValue("namaz_lng", String(pos.lng));
      saveValue("namaz_timezone", state.timezone);
      if (!isGps) {
        saveValue("namaz_city", city);
        saveValue("namaz_country", country);
      }
      state.dayKey = dayKey();
      hideStatus();
      renderAll();
      if (state.activeTab === "calendar") fetchMonthlyCalendar();
    }

    function fetchPrayerTimes(city, country) { return loadTimings(city, country, null); }
    function fetchByCoords(lat, lng) {
      return loadTimings(TRANSLATIONS[state.lang].gpsCityName, `${lat.toFixed(2)}, ${lng.toFixed(2)}`, { lat, lng });
    }
    function dayKey() {
      const p = getDatePartsInTimezone(state.timezone);
      return `${p.year}-${p.month}-${p.day}`;
    }
    function reload() {
      if (state.isGpsMode) fetchByCoords(state.lat, state.lng);
      else fetchPrayerTimes(state.city, state.country);
    }
    window.addEventListener("online", reload);

    let calSeq = 0;
    async function fetchMonthlyCalendar() {
      const my = ++calSeq;
      const t = TRANSLATIONS[state.lang];
      const reqKey = `${state.shownKey}:${state.calYear}-${state.calMonth}:${state.method}:${state.school}`;
      if (state.calLoadedKey === reqKey && state.calDays.length > 0) { renderCalendar(); return; }
      const msgEl = document.getElementById("cal-message");
      const wrapEl = document.getElementById("cal-table-wrap");
      msgEl.textContent = t.calLoading;
      msgEl.classList.remove("hidden");
      wrapEl.classList.add("hidden");
      try {
        const data = await fetchMonth(state.calYear, state.calMonth, { lat: state.lat, lng: state.lng }, state.isGpsMode ? null : state.country);
        if (my !== calSeq) return;
        state.calDays = data;
        state.calLoadedKey = reqKey;
        renderCalendar();
      } catch (e) {
        if (my === calSeq) msgEl.textContent = t.calError;
      }
    }

    function requestGpsLocation() {
      const t = TRANSLATIONS[state.lang];
      if (!navigator.geolocation) {
        showStatus(t.gpsDenied, "error");
        return;
      }
      showStatus(t.gpsLoading, "info");
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        () => showStatus(t.gpsDenied, "error"),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
      );
    }

    // =========================================================================
    // ЧАСТЬ 4: ПРОФЕССИОНАЛЬНЫЙ КОМПАС КИБЛЫ (Живой датчик + расстояние + подсказка)
    // =========================================================================
    function buildCompassTicks() {
      const layer = document.getElementById("compass-ticks-layer");
      if (!layer || layer.children.length > 0) return;
      const svgNS = "http://www.w3.org/2000/svg";
      for (let deg = 0; deg < 360; deg += 5) {
        const isMajor = deg % 30 === 0;
        const isMid = deg % 15 === 0;
        const rOuter = 122;
        const rInner = isMajor ? 108 : isMid ? 113 : 117;
        const rad = ((deg - 90) * Math.PI) / 180;
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", (150 + rOuter * Math.cos(rad)).toFixed(1));
        line.setAttribute("y1", (150 + rOuter * Math.sin(rad)).toFixed(1));
        line.setAttribute("x2", (150 + rInner * Math.cos(rad)).toFixed(1));
        line.setAttribute("y2", (150 + rInner * Math.sin(rad)).toFixed(1));
        line.setAttribute("stroke", deg === 0 ? "#dc2626" : "var(--compass-tick)");
        line.setAttribute("stroke-width", isMajor ? "2" : "1");
        layer.appendChild(line);
      }
    }

    function calculateQiblaBearing(lat, lng) {
      const toRad = (deg) => (deg * Math.PI) / 180;
      const toDeg = (rad) => (rad * 180) / Math.PI;
      const phi1 = toRad(lat);
      const phi2 = toRad(KAABA_LAT);
      const deltaLambda = toRad(KAABA_LNG - lng);
      const y = Math.sin(deltaLambda);
      const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
      return (toDeg(Math.atan2(y, x)) + 360) % 360;
    }

    function calculateDistanceKm(lat1, lng1, lat2, lng2) {
      const R = 6371;
      const toRad = (deg) => (deg * Math.PI) / 180;
      const dLat = toRad(lat2 - lat1);
      const dLng = toRad(lng2 - lng1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function formatKm(km) {
      return String(km).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    function normalizeHeading(deg) {
      return ((deg % 360) + 360) % 360;
    }

    function updateQiblaVisuals() {
      const t = TRANSLATIONS[state.lang];
      const { lat, lng } = state.qiblaPos || state;
      const bearing = calculateQiblaBearing(lat, lng);
      const distKm = calculateDistanceKm(lat, lng, KAABA_LAT, KAABA_LNG);
      const dirIdx = Math.round(bearing / 45) % 8;

      // Мини-карточка на экране "Сегодня"
      document.getElementById("mini-qibla-title").textContent = t.miniQiblaTitle;
      document.getElementById("mini-qibla-angle").textContent = `${bearing.toFixed(1)}°`;
      document.getElementById("mini-qibla-dir").textContent = t.cardinals[dirIdx];
      document.getElementById("mini-qibla-dist").textContent = `~${formatKm(distKm)} ${t.kmToKaaba}`;
      document.getElementById("open-qibla-btn").textContent = t.openQiblaBtn;
      document.getElementById("mini-qibla-arrow").style.transform = `rotate(${bearing}deg)`;

      // Большая вкладка "Кибла"
      const latStr = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}`;
      const lngStr = `${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? "E" : "W"}`;
      const cityLabel = state.isGpsMode || state.qiblaPos
        ? `${t.gpsCityName} (${latStr}, ${lngStr})`
        : `${formatCityName(state.city, state.country)} · ${latStr}, ${lngStr}`;

      document.getElementById("qibla-page-title").textContent = t.qiblaPageTitle;
      document.getElementById("qibla-city-subtitle").textContent = cityLabel;
      document.getElementById("big-compass-n").textContent = t.compass[0];
      document.getElementById("big-compass-e").textContent = t.compass[1];
      document.getElementById("big-compass-s").textContent = t.compass[2];
      document.getElementById("big-compass-w").textContent = t.compass[3];

      document.getElementById("stat-heading-label").textContent = t.statHeadingLabel;
      document.getElementById("stat-qibla-label").textContent = t.statQiblaLabel;
      document.getElementById("stat-dist-label").textContent = t.statDistLabel;
      document.getElementById("stat-qibla-value").textContent = `${bearing.toFixed(1)}°`;
      document.getElementById("stat-dist-value").textContent = `${formatKm(distKm)} km`;
      document.getElementById("manual-slider-label").textContent = t.manualSliderLabel;
      document.getElementById("qibla-howto-text").textContent = t.qiblaHowto;

      const heading = normalizeHeading(state.liveHeading);
      const headingCard = t.cardinals[Math.round(heading / 45) % 8];
      document.getElementById("stat-heading-value").textContent = `${Math.round(heading)}° ${headingCard}`;
      document.getElementById("manual-slider-val").textContent = `${Math.round(heading)}° (${headingCard})`;
      document.getElementById("dial-center-angle").textContent = `${Math.round(bearing)}°`;

      // Вращение диска и маркера Каабы
      document.getElementById("qibla-dial-rotator").style.transform = `rotate(${-heading}deg)`;
      document.getElementById("qibla-kaaba-marker").style.transform = `rotate(${bearing}deg)`;

      // Расчет поворота (вправо/влево) до Киблы
      const delta = ((bearing - heading + 540) % 360) - 180;
      const absDelta = Math.round(Math.abs(delta));
      const isAligned = Math.abs(delta) <= 5;

      const guidanceBox = document.getElementById("qibla-guidance-box");
      const guidanceText = document.getElementById("qibla-guidance-text");
      const glow = document.getElementById("compass-aligned-glow");
      const mainCard = document.getElementById("qibla-main-card");
      const pointer = document.getElementById("phone-top-pointer");

      if (!state.liveCompassActive && !state.hasSensorReading && heading === 0) {
        guidanceText.textContent = t.guidanceIdle;
        guidanceBox.className = "rounded-2xl px-4 py-3 text-center mb-5 border surface-subtle";
        guidanceText.className = "text-sm sm:text-base font-bold brand-text";
        glow.setAttribute("opacity", "0");
        mainCard.classList.remove("compass-aligned-card");
        pointer.style.borderTopColor = "#d4af37";
      } else if (isAligned) {
        guidanceText.textContent = t.guidanceAligned;
        guidanceBox.className = "rounded-2xl px-4 py-3 text-center mb-5 border border-emerald-400 bg-emerald-500/15";
        guidanceText.className = "text-sm sm:text-base font-extrabold text-emerald-700 dark:text-emerald-300";
        glow.setAttribute("opacity", "1");
        mainCard.classList.add("compass-aligned-card");
        pointer.style.borderTopColor = "#10b981";
        state.wasAligned = true;
      } else {
        state.wasAligned = false;
        guidanceText.textContent = delta > 0 ? t.guidanceRight(absDelta) : t.guidanceLeft(absDelta);
        guidanceBox.className = "rounded-2xl px-4 py-3 text-center mb-5 border border-amber-300/60 bg-amber-500/10";
        guidanceText.className = "text-sm sm:text-base font-bold brand-text";
        glow.setAttribute("opacity", "0");
        mainCard.classList.remove("compass-aligned-card");
        pointer.style.borderTopColor = "#d4af37";
      }

      document.getElementById("live-compass-btn-label").textContent = state.liveCompassActive
        ? t.liveCompassActive
        : t.liveCompassOn;
    }

    function handleDeviceOrientation(event) {
      let heading = null;
      if (typeof event.webkitCompassHeading === "number" && !Number.isNaN(event.webkitCompassHeading)) {
        heading = event.webkitCompassHeading;
      } else if ((event.absolute || event.type === "deviceorientationabsolute") && typeof event.alpha === "number") {
        heading = (360 - event.alpha + (screen.orientation?.angle || 0)) % 360;
      }
      if (heading === null) return;
      state.hasSensorReading = true;
      state.liveHeading = normalizeHeading(heading);
      document.getElementById("manual-heading-slider").value = String(Math.round(state.liveHeading));
      document.getElementById("qibla-sensor-status").textContent = "";
      updateQiblaVisuals();
    }

    async function enableLiveCompass() {
      const t = TRANSLATIONS[state.lang];
      const statusEl = document.getElementById("qibla-sensor-status");

      if (typeof window.DeviceOrientationEvent === "undefined") {
        statusEl.textContent = t.sensorUnsupported;
        return;
      }

      try {
        if (typeof DeviceOrientationEvent.requestPermission === "function") {
          const perm = await DeviceOrientationEvent.requestPermission();
          if (perm !== "granted") {
            statusEl.textContent = t.sensorDenied;
            return;
          }
        }
      } catch (e) {
        statusEl.textContent = t.sensorDenied;
        return;
      }

      if (state.orientationListener) {
        window.removeEventListener("deviceorientationabsolute", state.orientationListener, true);
        window.removeEventListener("deviceorientation", state.orientationListener, true);
      }

      state.orientationListener = handleDeviceOrientation;
      state.liveCompassActive = true;
      state.hasSensorReading = false;
      statusEl.textContent = t.sensorWaiting;

      window.addEventListener("deviceorientationabsolute", state.orientationListener, true);
      window.addEventListener("deviceorientation", state.orientationListener, true);
      updateQiblaVisuals();

      // Если через 2.5 секунды датчик не прислал ни одного угла (например, на ПК) — подсказываем про ползунок
      setTimeout(() => {
        if (state.liveCompassActive && !state.hasSensorReading) {
          statusEl.textContent = t.sensorUnsupported;
        }
      }, 2500);
    }

    // =========================================================================
    // ЧАСТЬ 5: ЧАСОВОЙ ПОЯС, ПРОГРЕСС-БАР И КОРРЕКТНЫЕ ДАТЫ
    // =========================================================================
    function getDatePartsInTimezone(tz) {
      const now = new Date();
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).formatToParts(now);
        const getPart = (type) => {
          const found = parts.find((p) => p.type === type);
          return found ? Number(found.value) : 0;
        };
        const h = getPart("hour") % 24;
        const m = getPart("minute");
        const s = getPart("second");
        return {
          year: getPart("year"),
          month: getPart("month"),
          day: getPart("day"),
          h, m, s,
          totalSecs: h * 3600 + m * 60 + s
        };
      } catch (e) {
        const h = now.getHours();
        const m = now.getMinutes();
        const s = now.getSeconds();
        return {
          year: now.getFullYear(),
          month: now.getMonth() + 1,
          day: now.getDate(),
          h, m, s,
          totalSecs: h * 3600 + m * 60 + s
        };
      }
    }

    function formatDateInTimezone(lang, locale, tz) {
      if (lang === "uz") {
        const p = getDatePartsInTimezone(tz);
        const dt = new Date(Date.UTC(p.year, p.month - 1, p.day));
        const weekday = UZ_WEEKDAYS[dt.getUTCDay()];
        const month = UZ_MONTHS[p.month - 1] || "";
        return `${weekday}, ${p.day}-${month} ${p.year}`;
      }
      try {
        return new Intl.DateTimeFormat(locale, {
          timeZone: tz,
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date());
      } catch (e) {
        return new Intl.DateTimeFormat(locale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date());
      }
    }

    function formatMonthLabel(lang, locale, year, month) {
      if (lang === "uz") {
        return `${UZ_MONTHS_CAP[month - 1] || ""} ${year}`;
      }
      const d = new Date(year, month - 1, 1);
      const name = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(d);
      return name.charAt(0).toUpperCase() + name.slice(1);
    }

    function timeToSecs(str) {
      const [hh, mm] = String(str).split(":").map(Number);
      return hh * 3600 + mm * 60;
    }

    function getNextPrayer(timings, tz) {
      const { totalSecs: nowSecs } = getDatePartsInTimezone(tz);
      const fardKeys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

      for (let i = 0; i < fardKeys.length; i++) {
        const key = fardKeys[i];
        const targetSecs = timeToSecs(timings[key]);
        if (targetSecs > nowSecs) {
          const prevSecs = i === 0
            ? timeToSecs(timings.Isha) - 24 * 3600
            : timeToSecs(timings[fardKeys[i - 1]]);
          const span = Math.max(1, targetSecs - prevSecs);
          const pct = Math.min(100, Math.max(0, ((nowSecs - prevSecs) / span) * 100));
          return { key, time: timings[key], diffSecs: targetSecs - nowSecs, isTomorrow: false, pct };
        }
      }
      const ishaSecs = timeToSecs(timings.Isha);
      const nextFajrSecs = timeToSecs(timings.Fajr) + 24 * 3600;
      const span = Math.max(1, nextFajrSecs - ishaSecs);
      const pct = Math.min(100, Math.max(0, ((nowSecs - ishaSecs) / span) * 100));
      return { key: "Fajr", time: timings.Fajr, diffSecs: nextFajrSecs - nowSecs, isTomorrow: true, pct };
    }

    function formatCountdown(totalSecs) {
      const safe = Math.max(0, totalSecs);
      const h = String(Math.floor(safe / 3600)).padStart(2, "0");
      const m = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
      const s = String(safe % 60).padStart(2, "0");
      return `${h}:${m}:${s}`;
    }

    function startCountdownLoop() {
      if (state.countdownTimer) clearInterval(state.countdownTimer);
      updateNextPrayerUI();
      state.countdownTimer = setInterval(updateNextPrayerUI, 1000);
    }

    function isRamadanActive() {
      if (state.ramadanMode === "on") return true;
      if (state.ramadanMode === "off") return false;
      return state.hijriMonthNum === 9;
    }

    function formatFastDuration(fajrStr, maghribStr, t) {
      const diffMins = Math.max(0, Math.round((timeToSecs(maghribStr) - timeToSecs(fajrStr)) / 60));
      const h = Math.floor(diffMins / 60);
      const m = diffMins % 60;
      return { text: t.ramadanDuration(h, m), short: `${h}:${String(m).padStart(2, "0")}` };
    }

    function updateRamadanUI() {
      const section = document.getElementById("ramadan-section");
      const active = isRamadanActive() && Boolean(state.timings);
      section.classList.toggle("hidden", !active);
      if (!active) return;

      const t = TRANSLATIONS[state.lang];
      const fajrStr = state.timings.Fajr;
      const imsakStr = state.timings.Imsak || fajrStr;
      const maghribStr = state.timings.Maghrib;
      const { totalSecs: nowSecs } = getDatePartsInTimezone(state.timezone);
      const fajrSecs = timeToSecs(fajrStr);
      const maghribSecs = timeToSecs(maghribStr);
      const dur = formatFastDuration(fajrStr, maghribStr, t);

      document.getElementById("ramadan-title").textContent = t.ramadanTitle;
      document.getElementById("ramadan-duration-badge").textContent = dur.text;
      document.getElementById("suhur-label").textContent = t.suhurLabel;
      document.getElementById("suhur-fajr-time").textContent = fajrStr;
      document.getElementById("suhur-imsak-sub").textContent = `${t.imsakPrefix} ${imsakStr}`;
      document.getElementById("iftar-label").textContent = t.iftarLabel;
      document.getElementById("iftar-maghrib-time").textContent = maghribStr;
      document.getElementById("iftar-sub").textContent = t.iftarSub;
      document.getElementById("ramadan-bar-start").textContent = `${t.ramadanBarStart} ${fajrStr}`;
      document.getElementById("ramadan-bar-end").textContent = `${t.ramadanBarEnd} ${maghribStr}`;
      document.getElementById("ramadan-duas-label").textContent = t.ramadanDuasLabel;
      document.getElementById("dua-suhur-title").textContent = t.duaSuhurTitle;
      document.getElementById("dua-suhur-translit").textContent = t.duaSuhurTranslit;
      document.getElementById("dua-suhur-mean").textContent = t.duaSuhurMean;
      document.getElementById("dua-iftar-title").textContent = t.duaIftarTitle;
      document.getElementById("dua-iftar-translit").textContent = t.duaIftarTranslit;
      document.getElementById("dua-iftar-mean").textContent = t.duaIftarMean;

      const suhurTile = document.getElementById("suhur-tile");
      const iftarTile = document.getElementById("iftar-tile");
      const statusEl = document.getElementById("ramadan-status-text");
      const cdLabel = document.getElementById("ramadan-cd-label");
      const cdValue = document.getElementById("ramadan-cd-value");
      const barEl = document.getElementById("ramadan-progress-bar");
      const pctEl = document.getElementById("ramadan-bar-pct");

      let pct = 0;
      suhurTile.style.borderColor = "var(--border-soft)";
      iftarTile.style.borderColor = "var(--border-soft)";

      if (nowSecs < fajrSecs) {
        statusEl.textContent = t.ramadanStatusPre;
        cdLabel.textContent = t.ramadanCdToSuhur;
        cdValue.textContent = formatCountdown(fajrSecs - nowSecs);
        suhurTile.style.borderColor = "#d4af37";
        pct = 0;
      } else if (nowSecs < maghribSecs) {
        statusEl.textContent = t.ramadanStatusFast;
        cdLabel.textContent = t.ramadanCdToIftar;
        cdValue.textContent = formatCountdown(maghribSecs - nowSecs);
        iftarTile.style.borderColor = "#d4af37";
        pct = Math.min(100, Math.max(0, ((nowSecs - fajrSecs) / Math.max(1, maghribSecs - fajrSecs)) * 100));
      } else {
        statusEl.textContent = t.ramadanStatusDone;
        cdLabel.textContent = t.ramadanCdNextSuhur;
        cdValue.textContent = formatCountdown(fajrSecs + 24 * 3600 - nowSecs);
        pct = 100;
      }

      barEl.style.width = `${pct.toFixed(1)}%`;
      pctEl.textContent = `${Math.round(pct)}%`;
    }

    function updateNextPrayerUI() {
      if (state.dayKey && state.dayKey !== dayKey()) { state.dayKey = dayKey(); reload(); }
      const localNow = getDatePartsInTimezone(state.timezone);
      document.getElementById("local-time-value").textContent =
        `${String(localNow.h).padStart(2, "0")}:${String(localNow.m).padStart(2, "0")}`;
      document.getElementById("tz-badge").textContent = state.timezone;

      if (!state.timings) return;
      const t = TRANSLATIONS[state.lang];
      const next = getNextPrayer(state.timings, state.timezone);

      document.getElementById("next-prayer-name").textContent = t.prayers[next.key];
      document.getElementById("next-prayer-time").textContent = next.isTomorrow ? `${next.time} ${t.tomorrowSuffix}` : next.time;
      document.getElementById("countdown-value").textContent = formatCountdown(next.diffSecs);
      document.getElementById("prayer-progress-bar").style.width = `${next.pct.toFixed(1)}%`;

      if (state.soundEnabled && next.diffSecs <= 1 && !next.isTomorrow) {
        const alertId = `${localNow.year}-${localNow.month}-${localNow.day}-${next.key}`;
        if (state.lastAlertKey !== alertId) {
          state.lastAlertKey = alertId;
          playSoftChime();
        }
      }

      document.querySelectorAll(".prayer-row").forEach((el) => {
        el.classList.toggle("is-next", el.dataset.prayer === next.key);
      });
      updateRamadanUI();
    }

    // =========================================================================
    // ЧАСТЬ 6: НАВИГАЦИЯ И ОТРИСОВКА ИНТЕРФЕЙСА
    // =========================================================================
    function switchTab(tabName) {
      state.activeTab = tabName;
      document.getElementById("view-today").classList.toggle("hidden", tabName !== "today");
      document.getElementById("view-qibla").classList.toggle("hidden", tabName !== "qibla");
      document.getElementById("view-calendar").classList.toggle("hidden", tabName !== "calendar");
      document.getElementById("view-settings").classList.toggle("hidden", tabName !== "settings");

      document.querySelectorAll(".tab-btn, .bottom-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
      });

      if (tabName === "calendar") fetchMonthlyCalendar();
      if (tabName === "qibla") {
        updateQiblaVisuals();
        if (!state.isGpsMode && !state.qiblaGpsAttempted && navigator.geolocation) {
          state.qiblaGpsAttempted = true;
          const t = TRANSLATIONS[state.lang];
          const statusEl = document.getElementById("qibla-sensor-status");
          statusEl.textContent = t.qiblaGpsAuto;
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              state.qiblaPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
              statusEl.textContent = "";
              updateQiblaVisuals();
            },
            () => {
              statusEl.textContent = t.gpsDenied;
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
          );
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function formatCityName(city, country) {
      const t = TRANSLATIONS[state.lang];
      const found = UZ_CITIES.find(
        (c) => c.id.toLowerCase() === city.toLowerCase() && country.toLowerCase() === "uzbekistan"
      );
      if (found) return `${found[state.lang]}, ${t.countryUz}`;
      return `${city}, ${country}`;
    }

    function renderCalendar() {
      const t = TRANSLATIONS[state.lang];
      document.getElementById("cal-title").textContent = state.calMode === "ramadan"
        ? t.calModeRamadan
        : t.calTitle;
      document.getElementById("cal-subtitle").textContent = state.isGpsMode
        ? `${t.gpsCityName} (${state.lat.toFixed(2)}, ${state.lng.toFixed(2)})`
        : formatCityName(state.city, state.country);

      document.getElementById("cal-mode-prayer").textContent = t.calModePrayer;
      document.getElementById("cal-mode-ramadan").textContent = t.calModeRamadan;
      document.querySelectorAll(".cal-mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.calmode === state.calMode);
      });

      document.getElementById("cal-month-label").textContent = formatMonthLabel(state.lang, t.locale, state.calYear, state.calMonth);

      const theadRow = document.getElementById("cal-thead-row");
      theadRow.innerHTML = "";
      const headers = state.calMode === "ramadan"
        ? [t.thDay, t.thImsak, t.prayersShort.Fajr, t.prayersShort.Maghrib, t.thFasting]
        : [t.thDay, t.prayersShort.Fajr, t.prayersShort.Sunrise, t.prayersShort.Dhuhr, t.prayersShort.Asr, t.prayersShort.Maghrib, t.prayersShort.Isha];

      headers.forEach((label, idx) => {
        const th = document.createElement("th");
        th.className = (idx === 0 ? "py-2.5 px-3" : "py-2.5 px-2") + " font-semibold muted-text whitespace-nowrap";
        th.textContent = label;
        theadRow.appendChild(th);
      });

      const tbody = document.getElementById("cal-tbody");
      tbody.innerHTML = "";
      const todayParts = getDatePartsInTimezone(state.timezone);

      state.calDays.forEach((item) => {
        const g = item.date && item.date.gregorian;
        const h = item.date && item.date.hijri;
        const dayNum = g ? Number(g.day) : 0;
        const monthNum = g && g.month ? Number(g.month.number) : 0;
        const yearNum = g ? Number(g.year) : 0;
        const isToday = dayNum === todayParts.day && monthNum === todayParts.month && yearNum === todayParts.year;

        const tr = document.createElement("tr");
        tr.className = "border-b last:border-b-0 " + (isToday ? "today-row" : "");
        tr.style.borderColor = "var(--border-soft)";

        const dayTd = document.createElement("td");
        dayTd.className = "py-2.5 px-3 whitespace-nowrap";
        const daySpan = document.createElement("span");
        daySpan.textContent = String(dayNum);
        dayTd.appendChild(daySpan);
        if (h && h.day) {
          const hijriSub = document.createElement("span");
          hijriSub.className = "ml-1.5 text-[10px] muted-text font-normal";
          hijriSub.textContent = `${h.day}/${h.month ? h.month.number : ""}`;
          dayTd.appendChild(hijriSub);
        }
        tr.appendChild(dayTd);

        if (state.calMode === "ramadan") {
          const imsakStr = cleanTime(item.timings && (item.timings.Imsak || item.timings.Fajr));
          const fajrStr = cleanTime(item.timings && item.timings.Fajr);
          const maghribStr = cleanTime(item.timings && item.timings.Maghrib);
          const dur = formatFastDuration(fajrStr, maghribStr, t);
          [imsakStr, fajrStr, maghribStr, dur.short].forEach((val, idx) => {
            const td = document.createElement("td");
            td.className = "py-2.5 px-2 whitespace-nowrap" + (idx === 2 ? " font-semibold brand-text" : "");
            td.textContent = val;
            tr.appendChild(td);
          });
        } else {
          PRAYER_KEYS.forEach((key) => {
            const td = document.createElement("td");
            td.className = "py-2.5 px-2 whitespace-nowrap";
            td.textContent = cleanTime(item.timings && item.timings[key]);
            tr.appendChild(td);
          });
        }
        tbody.appendChild(tr);
      });

      document.getElementById("cal-message").classList.add("hidden");
      document.getElementById("cal-table-wrap").classList.remove("hidden");
    }

    function renderFavorites() {
      const t = TRANSLATIONS[state.lang];
      const container = document.getElementById("favorites-list");
      const countEl = document.getElementById("favorites-count");
      document.getElementById("favorites-heading").textContent = t.favoritesHeading;
      countEl.textContent = state.favorites.length > 0 ? String(state.favorites.length) : "";

      const favBtn = document.getElementById("fav-toggle-btn");
      if (state.isGpsMode) {
        favBtn.classList.add("hidden");
      } else {
        favBtn.classList.remove("hidden");
        const saved = isCurrentFavorite();
        document.getElementById("fav-toggle-icon").textContent = saved ? "★" : "☆";
        document.getElementById("fav-toggle-label").textContent = saved ? t.favSaved : t.favAdd;
      }

      const favSection = document.getElementById("favorites-section");
      if (favSection) {
        favSection.classList.toggle("hidden", state.favorites.length < 2);
      }
      container.innerHTML = "";
      if (state.favorites.length < 2) {
        return;
      }

      const activeKey = state.isGpsMode ? "" : favKey(state.city, state.country);
      state.favorites.forEach((fav, idx) => {
        const isActive = favKey(fav.city, fav.country) === activeKey;
        const chip = document.createElement("div");
        chip.className = "inline-flex items-center rounded-full border text-xs font-semibold transition " +
          (isActive ? "bg-[#0d3b2e] text-white border-[#0d3b2e] shadow-sm" : "surface-card hover:opacity-90");

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "pl-3 pr-1.5 py-1.5 cursor-pointer";
        const found = UZ_CITIES.find(
          (c) => c.id.toLowerCase() === fav.city.toLowerCase() && fav.country.toLowerCase() === "uzbekistan"
        );
        openBtn.textContent = found ? found[state.lang] : fav.city;
        openBtn.addEventListener("click", () => fetchPrayerTimes(fav.city, fav.country));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "pr-2.5 pl-1 py-1.5 opacity-60 hover:opacity-100 cursor-pointer";
        delBtn.setAttribute("aria-label", `Remove ${fav.city}`);
        delBtn.textContent = "×";
        delBtn.addEventListener("click", () => {
          state.favorites.splice(idx, 1);
          saveFavorites();
          renderFavorites();
        });

        chip.appendChild(openBtn);
        chip.appendChild(delBtn);
        container.appendChild(chip);
      });
    }

    function populateCitySelect() {
      const list = document.getElementById("uz-city-list");
      if (!list) return;
      list.innerHTML = "";
      UZ_CITIES.forEach((city) => {
        const isSelected = !state.isGpsMode && city.id.toLowerCase() === state.city.toLowerCase() && state.country.toLowerCase() === "uzbekistan";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "option";
        btn.setAttribute("aria-selected", isSelected ? "true" : "false");
        btn.className = "uz-city-row" + (isSelected ? " is-selected" : "");
        btn.innerHTML = `<span class="uz-city-name">${city[state.lang]}</span>` +
          (isSelected
            ? `<svg class="uz-city-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`
            : `<svg class="uz-city-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`);
        btn.addEventListener("click", () => {
          closeCityModal();
          fetchPrayerTimes(city.id, "Uzbekistan");
        });
        list.appendChild(btn);
      });
    }

    function populateMethodSelect() {
      const select = document.getElementById("method-select");
      select.innerHTML = "";
      CALC_METHODS.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = m[state.lang];
        if (m.id === state.method) opt.selected = true;
        select.appendChild(opt);
      });
    }

    function populateSchoolSelect() {
      const t = TRANSLATIONS[state.lang];
      const select = document.getElementById("school-select");
      select.innerHTML = "";
      ["1", "0"].forEach((id) => {
        const opt = document.createElement("option");
        opt.value = id;
        opt.textContent = t.schools[id];
        if (id === state.school) opt.selected = true;
        select.appendChild(opt);
      });
    }

    function showStatus(message, type) {
      const el = document.getElementById("status-banner");
      el.textContent = message;
      el.classList.remove("hidden", "bg-amber-50", "text-amber-900", "border-amber-200", "bg-red-50", "text-red-900", "border-red-200", "bg-emerald-50", "text-emerald-900", "border-emerald-200");
      if (type === "warn") el.classList.add("bg-amber-50", "text-amber-900", "border-amber-200");
      else if (type === "error") el.classList.add("bg-red-50", "text-red-900", "border-red-200");
      else el.classList.add("bg-emerald-50", "text-emerald-900", "border-emerald-200");
    }

    function hideStatus() {
      document.getElementById("status-banner").classList.add("hidden");
    }

    function renderAll() {
      const t = TRANSLATIONS[state.lang];
      document.documentElement.lang = state.lang;
      applyTheme();

      document.getElementById("app-title").textContent = t.appTitle;
      document.getElementById("tab-today-btn").textContent = t.tabToday;
      document.getElementById("tab-qibla-btn").textContent = t.tabQibla;
      document.getElementById("tab-calendar-btn").textContent = t.tabCalendar;
      document.getElementById("tab-settings-btn").textContent = t.tabSettings;
      document.getElementById("mob-tab-today").textContent = t.tabToday;
      document.getElementById("mob-tab-qibla").textContent = t.tabQibla;
      document.getElementById("mob-tab-calendar").textContent = t.tabCalendar;
      document.getElementById("mob-tab-settings").textContent = t.tabSettings;

      document.getElementById("local-time-label").textContent = t.localTimeLabel;
      document.getElementById("next-label").textContent = t.nextLabel;
      document.getElementById("countdown-label").textContent = t.countdownLabel;
      document.getElementById("uz-select-label").textContent = t.uzSelectLabel;
      document.getElementById("method-select-label").textContent = t.methodSelectLabel;
      document.getElementById("school-select-label").textContent = t.schoolSelectLabel;
      document.getElementById("world-search-label").textContent = t.worldSearchLabel;
      document.getElementById("gps-btn-label").textContent = t.gpsBtnLabel;
      document.getElementById("custom-city").placeholder = t.cityPlaceholder;
      document.getElementById("custom-country").placeholder = t.countryPlaceholder;
      document.getElementById("search-btn").textContent = t.searchBtn;
      document.getElementById("schedule-heading").textContent = t.scheduleHeading;
      document.getElementById("footer-text").textContent = `${t.footerText} · ${{ uz: "GPS koordinatalari Aladhan APIga yuboriladi va brauzerda saqlanadi", ru: "Координаты GPS передаются в Aladhan API и сохраняются в браузере", en: "GPS coordinates are sent to Aladhan API and stored in your browser" }[state.lang]}`;
      document.getElementById("footer-bug-label").textContent = t.bugLabel;

      document.getElementById("header-change-city-label").textContent = t.headerCityBtn;
      document.getElementById("city-modal-title").textContent = t.cityModalTitle;
      document.getElementById("settings-lang-title").textContent = t.settingsLangTitle;
      document.getElementById("settings-lang-desc").textContent = t.settingsLangDesc;
      document.getElementById("settings-theme-title").textContent = t.settingsThemeTitle;
      document.getElementById("settings-theme-desc").textContent = t.settingsThemeDesc;
      document.getElementById("theme-light-btn").textContent = t.themeLight;
      document.getElementById("theme-dark-btn").textContent = t.themeDark;
      const bgTitleEl = document.getElementById("settings-bg-title");
      if (bgTitleEl) bgTitleEl.textContent = t.settingsBgTitle;
      const bgGoldEl = document.getElementById("bg-label-gold");
      if (bgGoldEl) bgGoldEl.textContent = t.bgGold;
      const bgTealEl = document.getElementById("bg-label-teal");
      if (bgTealEl) bgTealEl.textContent = t.bgTeal;
      const bgSlateEl = document.getElementById("bg-label-slate");
      if (bgSlateEl) bgSlateEl.textContent = t.bgSlate;
      const bgSapphireEl = document.getElementById("bg-label-sapphire");
      if (bgSapphireEl) bgSapphireEl.textContent = t.bgSapphire;
      document.getElementById("settings-calc-title").textContent = t.settingsCalcTitle;
      document.getElementById("settings-calc-desc").textContent = t.settingsCalcDesc;
      document.getElementById("settings-sound-title").textContent = t.settingsSoundTitle;
      document.getElementById("settings-sound-desc").textContent = t.settingsSoundDesc;
      document.getElementById("sound-toggle-btn").textContent = state.soundEnabled ? t.soundOn : t.soundOff;
      document.getElementById("sound-test-btn").textContent = t.soundTest;
      document.getElementById("settings-ramadan-title").textContent = t.settingsRamadanTitle;
      document.getElementById("settings-ramadan-desc").textContent = t.settingsRamadanDesc;
      document.getElementById("ramadan-auto-btn").textContent = t.ramadanAuto;
      document.getElementById("ramadan-on-btn").textContent = t.ramadanOn;
      document.getElementById("ramadan-off-btn").textContent = t.ramadanOff;
      document.querySelectorAll(".ramadan-mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.ramadan === state.ramadanMode);
      });
      document.getElementById("cal-mode-prayer").textContent = t.calModePrayer;
      document.getElementById("cal-mode-ramadan").textContent = t.calModeRamadan;
      document.querySelectorAll(".cal-mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.calmode === state.calMode);
      });

      document.getElementById("city-name-text").textContent = state.isGpsMode
        ? `${t.gpsCityName} (${state.lat.toFixed(2)}, ${state.lng.toFixed(2)})`
        : formatCityName(state.city, state.country);

      document.getElementById("date-display").textContent = formatDateInTimezone(state.lang, t.locale, state.timezone);
      document.getElementById("hijri-display").textContent = state.hijri;

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === state.lang);
      });
      document.querySelectorAll(".tab-btn, .bottom-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
      });

      populateCitySelect();
      populateMethodSelect();
      populateSchoolSelect();
      renderFavorites();
      updateQiblaVisuals();

      if (state.calDays.length > 0) renderCalendar();
      else document.getElementById("cal-title").textContent = t.calTitle;

      const list = document.getElementById("prayer-list");
      list.innerHTML = "";
      if (state.timings) {
        const next = getNextPrayer(state.timings, state.timezone);
        PRAYER_KEYS.forEach((key) => {
          const card = document.createElement("div");
          card.dataset.prayer = key;
          card.className = "prayer-row flex items-center justify-between rounded-2xl px-4 py-3.5 border" + (key === next.key ? " is-next" : "");

          const left = document.createElement("div");
          left.className = "flex items-center gap-3 min-w-0";

          const dot = document.createElement("span");
          dot.className = "w-2.5 h-2.5 rounded-full shrink-0";
          dot.style.background = key === "Sunrise" ? "#f59e0b" : key === next.key ? "#d4af37" : "var(--accent-dot)";

          const label = document.createElement("span");
          label.className = "text-sm sm:text-base font-semibold truncate";
          label.textContent = t.prayers[key];

          left.appendChild(dot);
          left.appendChild(label);

          const time = document.createElement("span");
          time.className = "text-base sm:text-lg font-bold tabular-nums brand-text shrink-0";
          time.textContent = state.timings[key];

          card.appendChild(left);
          card.appendChild(time);
          list.appendChild(card);
        });
      }

      if (state.isFallback) showStatus(t.fallbackStatus, "warn");
      startCountdownLoop();
    }

    // =========================================================================
    // ЧАСТЬ 7: ОБРАБОТЧИКИ СОБЫТИЙ
    // =========================================================================
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveValue("namaz_lang", state.lang);
        renderAll();
      });
    });

    document.querySelectorAll(".tab-btn, .bottom-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("open-qibla-btn").addEventListener("click", () => switchTab("qibla"));

    document.getElementById("live-compass-btn").addEventListener("click", () => enableLiveCompass());

    document.getElementById("manual-heading-slider").addEventListener("input", (e) => {
      state.liveHeading = Number(e.target.value);
      state.hasSensorReading = true;
      updateQiblaVisuals();
    });

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.theme;
        saveValue("namaz_theme", state.theme);
        applyTheme();
      });
    });

    document.querySelectorAll(".ramadan-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ramadanMode = btn.dataset.ramadan;
        saveValue("namaz_ramadan_mode", state.ramadanMode);
        document.querySelectorAll(".ramadan-mode-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.ramadan === state.ramadanMode);
        });
        updateRamadanUI();
      });
    });

    document.querySelectorAll(".cal-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calMode = btn.dataset.calmode;
        saveValue("namaz_cal_mode", state.calMode);
        if (state.calDays.length > 0) renderCalendar();
        else fetchMonthlyCalendar();
      });
    });

    document.getElementById("sound-toggle-btn").addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      saveValue("namaz_sound", state.soundEnabled ? "1" : "0");
      renderAll();
    });

    document.getElementById("sound-test-btn").addEventListener("click", () => playSoftChime());

    document.getElementById("cal-prev-btn").addEventListener("click", () => {
      state.calMonth -= 1;
      if (state.calMonth < 1) { state.calMonth = 12; state.calYear -= 1; }
      fetchMonthlyCalendar();
    });

    document.getElementById("cal-next-btn").addEventListener("click", () => {
      state.calMonth += 1;
      if (state.calMonth > 12) { state.calMonth = 1; state.calYear += 1; }
      fetchMonthlyCalendar();
    });

    document.getElementById("fav-toggle-btn").addEventListener("click", () => {
      if (state.isGpsMode) return;
      const target = favKey(state.city, state.country);
      const existingIdx = state.favorites.findIndex((f) => favKey(f.city, f.country) === target);
      if (existingIdx >= 0) state.favorites.splice(existingIdx, 1);
      else state.favorites.push({ city: state.city, country: state.country });
      saveFavorites();
      renderFavorites();
    });

    // City selection is handled directly on each iOS row in #uz-city-list

    document.getElementById("method-select").addEventListener("change", (e) => {
      state.method = e.target.value;
      saveValue("namaz_method", state.method);
      if (state.isGpsMode) fetchByCoords(state.lat, state.lng);
      else fetchPrayerTimes(state.city, state.country);
    });

    document.getElementById("school-select").addEventListener("change", (e) => {
      state.school = e.target.value;
      saveValue("namaz_school", state.school);
      if (state.isGpsMode) fetchByCoords(state.lat, state.lng);
      else fetchPrayerTimes(state.city, state.country);
    });

    document.getElementById("gps-btn").addEventListener("click", () => {
      closeCityModal();
      requestGpsLocation();
    });

    document.getElementById("world-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const cityInput = document.getElementById("custom-city").value.trim();
      const countryInput = document.getElementById("custom-country").value.trim();
      if (!cityInput || !countryInput) return;
      closeCityModal();
      fetchPrayerTimes(cityInput, countryInput);
    });
    let modalTimer;
    function openCityModal() {
      const m = document.getElementById("city-modal");
      clearTimeout(modalTimer);
      m.classList.remove("hidden");
      void m.offsetHeight; // чтобы анимация стартовала из закрытого положения
      m.classList.add("open");
      document.documentElement.style.overflow = "hidden";
    }
    function closeCityModal() {
      const m = document.getElementById("city-modal");
      if (!m.classList.contains("open")) return;
      m.classList.remove("open");
      m.firstElementChild.style.transform = "";
      m.firstElementChild.style.transition = "";
      document.documentElement.style.overflow = "";
      modalTimer = setTimeout(() => m.classList.add("hidden"), 500);
    }

    // свайп вниз закрывает лист (только на телефонах и когда он прокручен в начало)
    (function enableSheetSwipe() {
      const sheet = document.getElementById("city-modal").firstElementChild;
      let startY = null, startTime = 0, dy = 0;
      sheet.addEventListener("touchstart", (e) => {
        startY = null; dy = 0;
        if (window.innerWidth >= 640 || e.touches.length !== 1) return;
        for (let el = e.target; el && el !== sheet.parentElement; el = el.parentElement) {
          if (el.scrollTop > 0) return;
        }
        startY = e.touches[0].clientY;
        startTime = e.timeStamp;
      }, { passive: true });
      sheet.addEventListener("touchmove", (e) => {
        if (startY === null) return;
        dy = e.touches[0].clientY - startY;
        if (dy <= 0) { sheet.style.transform = ""; return; }
        e.preventDefault();
        sheet.style.transition = "none";
        sheet.style.transform = `translateY(${dy}px)`;
      }, { passive: false });
      const end = (e) => {
        if (startY === null) return;
        startY = null;
        sheet.style.transition = "";
        const fast = dy > 30 && dy / (e.timeStamp - startTime) > 0.5;
        if (e.type === "touchend" && (dy > 120 || fast)) closeCityModal();
        else sheet.style.transform = "";
      };
      sheet.addEventListener("touchend", end);
      sheet.addEventListener("touchcancel", end);
    })();

    document.getElementById("header-city-btn").addEventListener("click", openCityModal);
    document.getElementById("hero-city-btn").addEventListener("click", openCityModal);
    document.getElementById("city-modal-close").addEventListener("click", closeCityModal);
    document.getElementById("city-modal").addEventListener("click", (e) => {
      if (e.target.id === "city-modal") closeCityModal();
    });


    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCityModal(); });
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

    // Запуск приложения
    buildCompassTicks();
    applyTheme();
    renderAll();
    fetchPrayerTimes(state.city, state.country);
  

    (function () {
      const VALID = ["gold", "teal", "slate", "sapphire"];
      const root = document.documentElement;
      const bgBtns = document.querySelectorAll(".bg-pick-btn");

      function setBg(bg) {
        if (!VALID.includes(bg)) bg = "gold";
        root.setAttribute("data-bg", bg);
        bgBtns.forEach(b => b.classList.toggle("active", b.dataset.bg === bg));
        try { localStorage.setItem("namaz_ios_bg", bg); } catch (_) {}
      }

      bgBtns.forEach(b => b.addEventListener("click", () => setBg(b.dataset.bg)));

      let savedBg = "gold";
      try { savedBg = localStorage.getItem("namaz_ios_bg") || "gold"; } catch (_) {}
      setBg(savedBg);
    })();
  