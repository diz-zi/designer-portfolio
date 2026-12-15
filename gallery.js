const galleryData = [
    // КНИГИ (images/books/)
    { category: "books", file: "books/cover_svoboda_vybora.jpg", title: "Дизайн обложки книги (психология)" },
    { category: "books", file: "books/cover_ninja_journal.jpg", title: "Дизайн обложки журнала" },
    { category: "books", file: "books/cover_granicy_razuma.jpg", title: "Дизайн обложки книги (научпоп)" },
    { category: "books", file: "books/cover_kto_ukral_varenye.jpg", title: "Дизайн обложки детской книги (серия Лесные истории)" },
    { category: "books", file: "books/cover_pirozhok_dlya_druga.jpg", title: "Дизайн обложки детской книги (серия Лесные истории)" },
    { category: "books", file: "books/cover_sladkiy_perepoloh.jpg", title: "Дизайн обложки детской книги (серия Лесные истории)" },
    { category: "books", file: "books/cover_malinovaya_tayna.jpg", title: " Дизайн обложки детской книги (серия Лесные истории)" },
    { category: "books", file: "books/cover_morozko.jpg", title: "Дизайн обложки детской книги (серия Сказки)" },
    { category: "books", file: "books/cover_russkie_skazki.jpg", title: "Дизайн обложки детской книги (серия Сказки)" },
    { category: "books", file: "books/cover_ananasovy_tresh.jpg", title: "Дизайн обложки книги (иронический детектив)" },
    { category: "books", file: "books/cover_smotri_v_glaza.jpg", title: "Дизайн обложки книги (философия)" },
    { category: "books", file: "books/cover_soleny_shelk.jpg", title: "Дизайн обложки книги (исторический роман)" },


    // БАННЕРЫ (images/banners/)
    { category: "banners", file: "banners/banner_01.jpg", title: "Баннеры юбилейные" },
    { category: "banners", file: "banners/banner_02.jpg", title: "Баннер к Дню защиты детей" },
    { category: "banners", file: "banners/banner_03.jpg", title: "Баннер к Дню Победы" },
    { category: "banners", file: "banners/banner_04.jpg", title: "Баннер «Памятник защитникам советского Заполярья»" },
    { category: "banners", file: "banners/banner_05.jpg", title: "Баннер юбилейный" },

    // ИНФОГРАФИКА (images/infografika/)
    { category: "infografika", file: "infografika/infografika_serebro.jpg", title: "Инфографика - Серебряная цепочка" }, 
    { category: "infografika", file: "infografika/infografika_fen.jpg", title: "Инфографика - Фен/выпрямитель" }, 
    { category: "infografika", file: "infografika/infografika_jensky_kostym1.jpg", title: "Инфографика - Женский костюм" },
    { category: "infografika", file: "infografika/infografika_jensky_kostym2.jpg", title: "A-B тесты Женский костюм" },
    { category: "infografika", file: "infografika/kartochki_futbolki.jpg", title: "Визуализация товара на модели" },
    { category: "infografika", file: "infografika/kartochka_futbolki2.jpg", title: "Анимация - Набор футболок", video: "https://vk.ru/video_ext.php?oid=583102287&id=456239083&hash=7230c8dfdf953d92ff&loop=1" }, 
    { category: "infografika", file: "infografika/kartochka_pijak3.jpg", title: "Инфографика - Пиджак/Размерная сетка" },
    { category: "infografika", file: "infografika/infografika_topik.jpg", title: "Инфографика - Топик" },
    { category: "infografika", file: "infografika/infografika_kardigan.jpg", title: "Инфографика - Кардиган" },
    { category: "infografika", file: "infografika/infografika_tapki.jpg", title: "Инфографика - Тапочки" }, 
    { category: "infografika", file: "infografika/infografika_uggi.jpg", title: "Инфографика - Угги" },
    { category: "infografika", file: "infografika/infografika_pylesos.jpg", title: "Инфографика - Пылесос" }, 
    { category: "infografika", file: "infografika/kartochka_aerogril.jpg", title: "Инфографика - Аэрогриль" }, 
    { category: "infografika", file: "infografika/infografika_kompressor2.jpg", title: "Инфографика - Компрессор" }, 
    { category: "infografika", file: "infografika/kartochka_mylo.jpg", title: "Инфографика - Мыло ручной работы" }, 
    { category: "infografika", file: "infografika/kartochka_kovrik3.jpg", title: "Инфографика - Коврик для мыши" }, 
    { category: "infografika", file: "infografika/kartochka_podokonnik3.jpg", title: "Инфографика - Подоконник" }, 
    { category: "infografika", file: "infografika/kartochki_belki.jpg", title: "Инфографика - Садовая фигурка" },  
    { category: "infografika", file: "infografika/kartochki_dveri3.jpg", title: "Инфографика - Межкомнатная дверь" }, 
    { category: "infografika", file: "infografika/kartochki_shurupovert3.jpg", title: "Инфографика - Шуруповерт" }, 
    { category: "infografika", file: "infografika/kartochki_multimetr3.jpg", title: "Инфографика - Мультиметр" }, 
    { category: "infografika", file: "infografika/syvorotka.jpg", title: "Инфографика - Сыворотка" }, 
    { category: "infografika", file: "infografika/kartochki_naushniki.jpg", title: "Инфографика - Наушники" }, 

    // ФУД (images/food/)
    { category: "food", file: "food/kokteyl_novogodny.jpg", title: "Коктейль «Новогодний» - Шампанское" },
    { category: "food", file: "food/kokteyl_zimny.jpg", title: "Коктейль «Зимний» - Сидр" },
    { category: "food", file: "food/kokteyl_svejest.jpg", title: "Коктейль «Свежесть» - Тоник" },
    { category: "food", file: "food/kokteyl_letny.jpg", title: "Коктейль «Летний» - Игристое" },
    { category: "food", file: "food/salat_d_kapriz.jpg", title: "Салат «Дамский каприз»" },
    { category: "food", file: "food/salat_ogurec_s_gor.jpg", title: "Салат «Огуречный с горчицей»" },
    { category: "food", file: "food/food_sous_barbekyu.jpg", title: "Фуд-инфографика - Соус Барбекю" },
    { category: "food", file: "food/food_sous_chesnochny.jpg", title: "Фуд-инфографика - Чесночный соус" },
    { category: "food", file: "food/food_sous_ostry.jpg", title: "Фуд-инфографика - Острый соус" },
    { category: "food", file: "food/food_sous_syrny.jpg", title: "Фуд-инфографика - Сырный соус" },
    { category: "food", file: "food/food_recept_shaurmy.jpg", title: "Фуд-инфографика - Шаурма с курицей" },
    { category: "food", file: "food/food_recept_shaurmy2.jpg", title: "Фуд-инфографика - Шаурма с шашлыком из говядины" },
    { category: "food", file: "food/food_banner_shaurmy.jpg", title: "Шаурма (баннер)" },
    { category: "food", file: "food/food_banner_shaurmy_2.jpg", title: "Шаурма (баннер) 2" },
    { category: "food", file: "food/food_banner_shaurmy_3.jpg", title: "Шаурма (баннер) 3" },
    { category: "food", file: "food/food_brending.jpg", title: "Брендинг (фуд)" },
    

    // ДЕТСКОЕ (images/kids/)
    { category: "kids", file: "kids/kids_konik_gorbunok.jpg", title: "Развивающий плакат Конёк-Горбунок" },
    { category: "kids", file: "kids/kids_rasrkaska_preview.jpg", title: "Раскраска «Дождик в лесу» (интерактивный просмотр)", link: "https://diz-zi.github.io/designer-portfolio/pages/raskraska.html" },
    { category: "kids", file: "kids/kids_ugaday_skazku.jpg", title: "Развивающий плакат Гуси-лебеди" },
     { category: "kids", file: "kids/plakat2.jpg", title: "Плакат к 1 сентября" },

    // УПАКОВКА (images/packaging/)
    { category: "packaging", file: "packaging/etiketka_ledenec_morojenoe.jpg", title: "Дизайн и верстка упаковки «Леденец-мороженое»" },
    { category: "packaging", file: "packaging/upakovka_podarkov_k_n_godu.jpg", title: "Дизайн упаковки новогодних подарков (интерактивный просмотр)", link: "https://diz-zi.github.io/designer-portfolio/pages/Novy_god_upakovka_podarkov.html" },
    { category: "packaging", file: "packaging/upakovka.jpg", title: "Верстка упаковки «Лакомства для собак»" },
    { category: "packaging", file: "packaging/plastyr.jpg", title: "Дизайн и верстка упаковки «Пластырь для коленей»" },
    { category: "packaging", file: "packaging/etiketka_sprey_tonik.jpg", title: "Дизайн и верстка этикетки «Спрей-тоник для волос»" },
    { category: "packaging", file: "packaging/etiketka_krem.jpg", title: "Верстка этикетки «Увлажняющий крем»" },
    { category: "packaging", file: "packaging/etiketka_pudra.jpg", title: "Верстка этикетки «Энзимная пудра»" },
    { category: "packaging", file: "packaging/upakovka1.jpg", title: "Дизайн и верстка упаковки «Корм для черепах»" },

    // ПОЛИГРАФИЯ (images/polygraphy/)
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_1.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_2.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_3.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_5.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_6.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_novy_god_7.jpg", title: "Новогодняя открытка" },
    { category: "polygraphy", file: "polygraphy/postcard_9may.jpg", title: "Открытка «9 Мая»" },
    { category: "polygraphy", file: "polygraphy/vkladysh1.jpg", title: "Вкладыш в товар" },
    { category: "polygraphy", file: "polygraphy/vkladysh2.jpg", title: "Вкладыш в товар" },
    { category: "polygraphy", file: "polygraphy/vkladysh3.jpg", title: "Вкладыш в товар" },

    // ПРЕЗЕНТАЦИИ (images/presentations/)
    { category: "presentations", file: "presentations/presentation_kp.jpg", title: "Коммерческое предложение" },

    // СОЦСЕТИ (images/social/)
    { category: "social", file: "social/shumoizol.jpg", title: "Оформление сообщества ВК - Мастерская шумозашиты" },
    { category: "social", file: "social/muzej.jpg", title: "Оформление сообщества ВК - Школьный музей боевой славы" },
    { category: "social", file: "social/u_shu.jpg", title: "Оформление сообщества ВК - Школа УШУ" },
    { category: "social", file: "social/opyty.jpg", title: "Оформление сообщества ВК - Занимательные эксперименты" },
    { category: "social", file: "social/hraniteli.jpg", title: "Оформление сообщества ВК - Волонтерское движение" },
    { category: "social", file: "social/kukly.jpg", title: "Оформление сообщества ВК - Статуэтки ручной работы" },
    { category: "social", file: "social/brendy.jpg", title: "Оформление сообщества ВК - Брендовая одежда" },
    { category: "social", file: "social/veterinary.jpg", title: "Оформление сообщества ВК - Ветеринарные услуги" },
    { category: "social", file: "social/kino.jpg", title: "Оформление сообщества ВК - Детективное кино и сериалы" },
    { category: "social", file: "social/master.jpg", title: "Оформление сообщества ВК - Мастер на все руки" },
    { category: "social", file: "social/uyut.jpg", title: "Оформление сообщества ВК - Товары для дома и уюта" },
    { category: "social", file: "social/kiber.jpg", title: "Оформление сообщества ВК - Киберкафе" },
    { category: "social", file: "social/matreshka2.jpg", title: "Оформление сообщества ВК - Магазин новогодних подарков" }

];
