'use strict';

const kz = {
  copyrightCompany:'ЖШС TLC «Qaztasymal»', support:'Қолдау қызметі', legalNavigation:'Құжаттар және қолдау',
  home:'Qaztasymal — басты бет', qrAlt:'Qaztasymal жүктеуге арналған QR-код', appleAria:'App Store дүкеніндегі Qaztasymal', googleAria:'Google Play дүкеніндегі Qaztasymal', skip:'Мазмұнға өту', navigation:'Навигация', navServices:'Қызметтер', navHow:'Қалай жұмыс істейді', navPartners:'Серіктестерге', navContacts:'Байланыс', download:'Қосымшаны жүктеу', menu:'Мәзірді ашу',
  heroEyebrow:'ҚАЗАҚСТАНДА ЖАСАЛҒАН', heroTitle1:'Қала жақын.', heroTitle2:'Күніңіз жеңіл.', heroDescription:'Шаруаңызбен жолға шығу, сәлемдеме жіберу немесе кешкі асқа тапсырыс беру. Жоспарларыңызға — бір Qaztasymal қосымшасы.',
  storeApple:'Жүктеп алыңыз', storeGoogle:'Жүктеп алыңыз', qrButton:'Немесе QR-кодты сканерлеңіз', heroAlt:'Көгілдір такси, курьер скутері және сәлемдеме', taxiTag:'Сізді күткен жерге', deliveryTag:'Есіктен есікке дейін', deliveryTagSmall:'Маңыздысы — мекенжайға', artCaption:'ӘР КҮНІҢІЗ. ҚОЗҒАЛЫСТА.',
  servicesEyebrow:'БІР ҚОСЫМША — КӨП МҮМКІНДІК', servicesTitle:'Бүгінгі жоспарыңыз қандай?', servicesAside:'Үлкен жоспарлар мен<br>күнделікті шағын істер үшін.', serviceTabs:'Qaztasymal қызметтері', taxi:'Qaz Taxi', courier:'Курьер', shops:'Дүкендер', pharmacy:'Дәріханалар', food:'Мейрамханалар', routeFinish:'Жоспарларыңыз', routeStart:'Сіз осындасыз', routeLegend:'Әр бағыт сізден басталады', serviceNote:'Қолжетімді қызметтер мен ұсыныстар мекенжайыңызға байланысты. Оларды қосымшадан қараңыз.',
  phoneSticker:'Бәрі қолыңызда', screenAlt:'Qaztasymal қосымшасының басты экраны', phoneCaption:'Қалаңыз қалтаңызда', howEyebrow:'БАСТАУ СІЗ ОЙЛАҒАННАН ДА ОҢАЙ', howTitle1:'Аз әурешілік.', howTitle2:'Көп мүмкіндік.', howIntro:'Бірнеше қарапайым қадам — өзіңіз үшін маңызды істерге қайта оралыңыз.', step1Title:'Қосымшаны жүктеңіз', step1Text:'Qaztasymal қосымшасын App Store немесе Google Play дүкенінен орнатып, тіркеліңіз.', step2Title:'Қажетті қызметті таңдаңыз', step2Text:'Такси, курьер немесе дүкеннен тапсырыс. Мекенжайыңызды және тапсырыс мәліметтерін көрсетіңіз.', step3Title:'Әрі қарай — өз жоспарыңыз', step3Text:'Тапсырысты растап, оның мәртебесін қосымшадан бақылаңыз.', tryApp:'Qaztasymal-ды қолданып көру',
  partnersEyebrow:'БІРГЕ АЛҒА БАСАМЫЗ', partnersTitle:'Бізбен бірге мүмкіндік көп', driverLabel:'ЖҮРГІЗУШІЛЕР МЕН КУРЬЕРЛЕРГЕ', driverTitle:'Өз жолыңыз.<br>Өз мүмкіндігіңіз.', driverText:'Qaztasymal-ға қосылыңыз: жолаушы тасымалдаңыз немесе тапсырыс жеткізіңіз. Қосылу шарттарын біздің командамыздан біліңіз.', joinTeam:'Серіктес болу', businessLabel:'ДҮКЕНДЕР МЕН МЕЙРАМХАНАЛАРҒА', businessTitle:'Сіздің бизнесіңіз.<br>Клиенттерге жақын.', businessText:'Бизнеске арналған QaztasymalPro қосымшасында тапсырыстарды қабылдап, тауарлар мен мәзірді басқарыңыз, жеткізуді бақылаңыз.', businessCta:'QaztasymalPro-ны ашу',
  faqEyebrow:'БӘРІ ТҮСІНІКТІ', faqTitle:'Сұрақтарыңыз бар ма?<br>Біз жаныңыздамыз.', faqIntro:'Қосымша мен сервистің мүмкіндіктерін түсінуге көмектесеміз.', writeUs:'Бізге жазу', phoneGeneral:'Жалпы сұрақтар', phoneRestaurants:'Мейрамханалармен серіктестік', faq1Q:'Qaztasymal қайда жұмыс істейді?', faq1A:'Qaztasymal — Қазақстан бойынша такси тапсырыс беру және курьерлік жеткізу сервисі. Қолжетімді қызметтерді, дүкендер мен мейрамханаларды көру үшін қосымшада мекенжайыңызды көрсетіңіз.', faq2Q:'Таксиге немесе жеткізуге қалай тапсырыс беруге болады?', faq2A:'Qaztasymal-ды жүктеп, тіркеліңіз және басты экраннан қажетті қызметті таңдаңыз. Мекенжайларды, тапсырыс мәліметтерін толтырып, тапсырысты қосымшада растаңыз.', faq3Q:'Бағасын қайдан көруге болады?', faq3A:'Ағымдағы бағаны және қолжетімді төлем тәсілдерін тапсырыс беру кезінде қосымшадан қараңыз. Шарттар таңдалған қызмет пен тапсырыс параметрлеріне байланысты.', faq4Q:'Дүкенді немесе мейрамхананы қалай қосуға болады?', faq4A:'<a href="tel:+77718534990">+7 771 853 49 90</a> телефоны немесе <a href="mailto:qaztasymal.business@gmail.com">qaztasymal.business@gmail.com</a> электрондық поштасы арқылы бізбен байланысыңыз. Командамыз серіктестік шарттары және QaztasymalPro-мен жұмыс істеу туралы айтып береді.',
  downloadEyebrow:'БҮГІНГІ КҮНДІ ЖЕҢІЛДЕТЕЙІК ПЕ?', downloadTitle:'Әр күніңіз —<br>Qaztasymal-мен.', downloadText:'Такси, жеткізу және күнделікті істер — бір қосымшада.', qrCaption:'Камераны бағыттаңыз.<br>Сіз жолға дайынсыз.',
  footerTagline:'Күніңізге серік боламыз.', companyShort:'ЖШС TLC «Qaztasymal»', companyFull:'Жауапкершілігі шектеулі серіктестік TLC «Qaztasymal»', binLabel:'БСН', copyBin:'БСН көшіру', registrationLabel:'Тіркелу күні:', addressLabel:'Заңды мекенжайы', companyAddress:'Қазақстан Республикасы, Алматы қаласы, Алатау ауданы, Алгабас шағын ауданы, Сазсырнай көшесі, 8-үй', activityLabel:'Қызмет түрі', companyActivity:'Бүкіл Қазақстан бойынша такси тапсырыс беру және курьерлік жеткізілім қызметі', oked:'ЭҚЖЖ 96090', rights:'Барлық құқықтар қорғалған.', privacy:'Құпиялылық саясаты', backTop:'Жоғары',
  groupHome:'Qaz Group — басты бет', requestCta:'Өтінім қалдыру', more:'Толығырақ', ourProducts:'Біздің өнімдер', groupTagline:'Қала мен бизнеске арналған сервистер.', motoTag:'Электромопедтер жалға', posTag:'Ақылды мейрамхана',
  groupEyebrow:'ҚАЗАҚСТАНДЫҚ СЕРВИСТЕР ЭКОЖҮЙЕСІ', groupTitle1:'Бір қала.', groupTitle2:'Төрт сервис.', groupDescription:'Qaz Group такси, жеткізу, электромопед жалға беру және мейрамханаларды автоматтандыруды біріктіреді. Қала мен бизнеске күн сайын қажеттінің бәрі.',
  productsEyebrow:'БІЗДІҢ ӨНІМДЕР', productsTitle:'Төрт сервис — бір команда', productsAside:'Қала тұрғындары<br>мен бизнес үшін.', cardTaxiLabel:'ҚАЛА ІШІНДЕГІ САПАРЛАР', cardTaxiText:'Таксиге бірнеше түртумен тапсырыс беріңіз: бағыт, көлік және төлем — қосымшада.', cardTasymalLabel:'ЖЕТКІЗУ', cardTasymalText:'Курьер және дүкендерден, дәріханалардан, мейрамханалардан тапсырыс — мекенжайыңызға жеткізумен.', cardMotoLabel:'ЭЛЕКТРОМОПЕД ЖАЛҒА БЕРУ', cardMotoText:'Курьерлер мен қала ішіндегі сапарларға электромопедтер — көлік сатып алмай-ақ.', cardPosLabel:'АҚЫЛДЫ МЕЙРАМХАНАЛАР', cardPosText:'Касса, QR-мәзір, ас үй, қойма және мекеме аналитикасы — бір жүйеде.',
  aboutFeaturesEyebrow:'КОМПАНИЯ ТУРАЛЫ', aboutFeaturesTitle:'Қалаға қызмет ететін технологиялар', aboutF1T:'Қазақстанда жасалған', aboutF1D:'Қалаларымызға арналған сервистерді жергілікті жолдарды, төлем тәсілдері мен әдеттерді ескеріп жасаймыз.', aboutF2T:'Бір экожүйе', aboutF2D:'Сапарлар, жеткізу, курьерлерге арналған көлік және мекемелерді автоматтандыру бірге жұмыс істейді.', aboutF3T:'Серіктестерге жақын', aboutF3D:'Жүргізушілерді, курьерлерді, дүкендер мен мейрамханаларды қосып, үнемі байланыста боламыз.',
  groupDriverText:'Qaz Taxi-де жолаушы тасымалдаңыз немесе Qaz Tasymal тапсырыстарын жеткізіңіз. Жұмысқа электромопед — Qaz Moto-да.', groupBusinessText:'Жеткізуді Qaz Tasymal арқылы қосып, залды, ас үйді және қойманы Qaz POS-пен автоматтандырыңыз.', connectBusiness:'Бизнесті қосу',
  requestEyebrow:'СҰРАҚТАРЫҢЫЗ ҚАЛДЫ МА?', requestTitle:'Өтінім қалдырыңыз', requestText:'Біз сізбен хабарласып, Qaz Group өнімдері туралы айтып береміз және серіктестік бойынша сұрақтарға жауап береміз.', formName:'Атыңыз', formPhone:'Телефон', formProduct:'Сізді не қызықтырады?', formOther:'Басқа', formMessage:'Түсініктеме', formSubmit:'Өтінім жіберу', formNote:'Түймені басу арқылы сіз <a href="/privacy/">құпиялылық саясатымен</a> келісесіз.',
  taxiEyebrow:'QAZ TAXI · ҚАЛА ІШІНДЕГІ САПАРЛАР', taxiTitle1:'Сізді күткен', taxiTitle2:'жерге.', taxiDescription:'Qaztasymal қосымшасындағы қалалық такси: бағытты көрсетіп, төлем тәсілін таңдаңыз және көлікті картадан бақылаңыз.', taxiFootnote:'Qaz Taxi Qaztasymal қосымшасында жұмыс істейді', taxiPayTag:'Төлем', taxiPayTagSmall:'Картамен немесе қолма-қол',
  taxiFeaturesEyebrow:'НЕГЕ QAZ TAXI', taxiFeaturesTitle:'Артық әурешіліксіз сапар', taxiF1T:'Бағыт картада', taxiF1D:'Қайдан және қайда бару керегін көрсетіңіз — сапар картада көрінеді.', taxiF2T:'Ыңғайлы төлем', taxiF2D:'Картамен немесе қолма-қол төлеңіз — өзіңізге ыңғайлысын таңдаңыз.', taxiF3T:'Сапарлар тарихы', taxiF3D:'Барлық сапарларыңыз қосымшада сақталады.',
  taxiStepsTitle:'Таксиге қалай тапсырыс беруге болады', taxiDriverText:'Qaz Taxi жүргізушісі болғыңыз келе ме? Өтінім қалдырыңыз — қосылу шарттарын айтып береміз.', taxiS1T:'Қосымшаны жүктеңіз', taxiS1D:'Qaztasymal қосымшасын App Store немесе Google Play дүкенінен орнатып, тіркеліңіз.', taxiS2T:'Qaz Taxi таңдаңыз', taxiS2D:'Көлік келетін мекенжайды және баратын жеріңізді көрсетіңіз.', taxiS3T:'Әрі қарай — өз жоспарыңыз', taxiS3D:'Тапсырысты растап, көлікті қосымшадан бақылаңыз.',
  motoEyebrow:'QAZ MOTO · ЭЛЕКТРОМОПЕД ЖАЛҒА БЕРУ', motoTitle1:'Тапсырыс көп.', motoTitle2:'Шығын аз.', motoDescription:'Курьерлер мен қала ішіндегі сапарларға электромопед жалға беру. Бензинсіз, көлік сатып алмай-ақ — алыңыз да, жұмыс істеңіз.', motoCta:'Электромопед жалға алу', motoTag1:'Электр', motoTag1Small:'Тыныш әрі үнемді', motoTag2:'Курьерлерге', motoTag2Small:'Жеткізуде жұмыс істеңіз',
  motoFeaturesEyebrow:'НЕГЕ QAZ MOTO', motoFeaturesTitle:'Сізге жұмыс істейтін көлік', motoF1T:'Жанармайды үнемдеу', motoF1D:'Электромопедке бензин керек емес: зарядтау жанармай құюдан арзанға түседі.', motoF2T:'Курьерлік жұмысқа', motoF2D:'Qaz Tasymal және басқа сервистерде жеткізу үшін ыңғайлы.', motoF3T:'Көлік сатып алмай', motoF3D:'Мопедке ақша салудың қажеті жоқ — жалға алып, жұмысты бастайсыз.', motoF4T:'Бизнеске', motoF4D:'Жеткізу қызметіңізге электромопедтер — компания үшін шарттарды талқылаймыз.',
  motoStepsTitle:'Қалай жалға алуға болады', motoS1T:'Өтінім қалдырыңыз', motoS1D:'Атыңыз бен телефоныңызды көрсетіңіз — менеджер қайта қоңырау шалады.', motoS2T:'Шарттарды таңдаңыз', motoS2D:'Міндеттеріңізге сай электромопед пен жалға алу мерзімін таңдаймыз.', motoS3T:'Алыңыз да, жолға шығыңыз', motoS3D:'Шартты рәсімдеп, электромопедті береміз — жұмыс істей беруге болады.',
  posEyebrow:'QAZ POS · АҚЫЛДЫ МЕЙРАМХАНАЛАР', posTitle1:'Ойлайтын', posTitle2:'мейрамхана.', posDescription:'Касса, QR-мәзір, ас үй экраны, қойма және аналитика — кафе, мейрамхана және желілерге арналған бір жүйе.', posCta:'Демо алу', posTag1:'Тапсырыс #1842', posTag1Small:'Ас үйге жіберілді', posTag2:'Аналитика', posTag2Small:'Ауысымдағы түсім',
  posFeaturesEyebrow:'МҮМКІНДІКТЕР', posFeaturesTitle:'Бүкіл мекеме бір жүйеде', posF1T:'Касса', posF1D:'Тапсырыстар, жеңілдіктер, қайтарулар және ауысымдар. Қолма-қол, картамен және QR арқылы төлеу.', posF2T:'QR-мәзір', posF2D:'Қонақ мәзірді телефоннан ашып, тапсырысты үстел басынан береді.', posF3T:'Ас үй экраны', posF3D:'Тапсырыстар бірден ас үйге түседі — қағазсыз, залда жүгірмей.', posF4T:'Қойма', posF4D:'Өнімдерді қабылдау, есептен шығару және қалдықтар бақылауда.', posF5T:'Аналитика', posF5D:'Түсім, орташа чек және танымал тағамдар — нақты уақытта.', posF6T:'Qaz Tasymal-мен жеткізу', posF6D:'Жеткізуді қосып, Qaztasymal қосымшасынан тапсырыс қабылдаңыз.',
  posStepsTitle:'Qaz POS-ты қалай қосуға болады', posS1T:'Өтінім және демо', posS1D:'Жүйені өз мекемеңіздің мысалында көрсетеміз.', posS2T:'Баптау', posS2D:'Құрылғыларды қосып, мәзірді енгіземіз және қызметкерлерді оқытамыз.', posS3T:'Жұмыс және өсу', posS3D:'Сатылымды бақылап, дамыңыз — біз әрқашан байланыстамыз.',
  motoAlt:'Курьер қобдишасы бар көгілдір электромопед және ауыспалы батарея', posAlt:'Мейрамхана кассасы, чек принтері, төлем терминалы және QR-мәзір',
  waAria:'WhatsApp-қа жазу',
  taxiAlt:'Қалалық жолдағы көгілдір жапсырмасы бар ақ такси', deliveryAlt:'Сәлемдемелер, курьердің термосөмкесі, дүкен мен дәріхананың пакеттері', motoCaption:'Бірнеше түртумен жалға алу', posCaption:'Мекеме қалтаңызда',
  psMotoName:'Электромопед №24', psMotoNear:'Жаныңызда · 300 м', psMotoTerm:'Жалға алу мерзімі', psDay:'Күн', psWeek:'Апта', psMonth:'Ай', psMotoRent:'Жалға алу', psToday:'Бүгін', psRevenue:'Ауысымдағы түсім', psOrders:'Тапсырыстар', psTable:'4-үстел', psCooking:'Дайындалуда', psNew:'Жаңа', psDelivery:'Жеткізу', psPaid:'Төленді',
  taxiCaption:'Бірнеше түртумен такси', psFrom:'Қайдан', psHere:'Менің орным', psTo:'Қайда', psWork:'Жұмыс', psCarOnWay:'Көлік жолда', psPayment:'Төлем', psCard:'Карта', psCash:'Қолма-қол', psTaxiOrder:'Такси шақыру',
  psWhat:'Не жібереміз?', psDocs:'Құжаттар', psParcel:'Сәлемдеме', psFood:'Тамақ', psPickup:'Алып кету', psOffice:'Кеңсе', psDropoff:'Жеткізу', psHome:'Үй', psStatus:'Тапсырыс мәртебесі', psAccepted:'Курьер тапсырысты қабылдады', psPicked:'Сәлемдеме курьерде', psOnWay:'Жолда', psDelivered:'Жеткізілді', psSend:'Курьермен жіберу',
  close:'Жабу', dialogEyebrow:'ӘРҚАШАН ҚОЛЫҢЫЗДА', forClients:'Клиенттерге', forBusiness:'Бизнеске', dialogNote:'Ресми қосымшалар дүкендерінен жүктеу'
};

const services = {
  ru: {
    taxi: { category:'ПОЕЗДКИ ПО ГОРОДУ', title:'Следующая остановка —<br>ваши планы.', description:'На работу, на встречу или домой. Укажите маршрут в Qaztasymal и закажите такси прямо в приложении.', features:['Маршрут и поездка на карте','Оплата картой или наличными','История поездок в приложении'], cta:'Поехали с Qaz Taxi', icon:'car' },
    delivery: { category:'КУРЬЕРСКАЯ ДОСТАВКА', title:'Важное —<br>из рук в руки.', description:'Документы, подарки и посылки. Оформите курьерскую доставку: укажите, откуда забрать и куда привезти.', features:['Отправка из приложения','Адреса отправителя и получателя','Детали заказа в одном месте'], cta:'Отправить с курьером', icon:'box' },
    shops: { category:'ЗАКАЗЫ ИЗ МАГАЗИНОВ', title:'Список покупок.<br>Без лишней поездки.', description:'Выберите доступный магазин и нужные товары в приложении. Повседневные покупки — с доставкой по вашему адресу.', features:['Магазины по вашему адресу','Выбор товаров в приложении','Оформление доставки'], cta:'Посмотреть магазины', icon:'bag' },
    pharmacy: { category:'АПТЕКИ РЯДОМ', title:'Для заботы<br>о себе и близких.', description:'Найдите доступные аптеки в Qaztasymal и посмотрите их ассортимент. Возможность заказа уточняйте в приложении.', features:['Доступные аптеки в одном разделе','Ассортимент в приложении','Заказ по вашему адресу'], cta:'Перейти к аптекам', icon:'pill' },
    food: { category:'ДОСТАВКА ИЗ РЕСТОРАНОВ', title:'Сегодня готовит<br>ваш любимый ресторан.', description:'Завтрак дома, обед в офисе или ужин с близкими. Выберите ресторан и блюда из доступного меню в приложении.', features:['Рестораны по вашему адресу','Меню и оформление заказа','Доставка к вашему столу'], cta:'Выбрать что-нибудь вкусное', icon:'food' }
  },
  kk: {
    taxi: { category:'ҚАЛА ІШІНДЕГІ САПАРЛАР', title:'Келесі аялдама —<br>жоспарларыңыз.', description:'Жұмысқа, кездесуге немесе үйге. Qaztasymal-да бағытыңызды көрсетіп, қосымшадан таксиге тапсырыс беріңіз.', features:['Бағыт пен сапар картада','Картамен немесе қолма-қол төлеу','Сапарлар тарихы қосымшада'], cta:'Qaz Taxi-мен жолға шығайық', icon:'car' },
    delivery: { category:'КУРЬЕРЛІК ЖЕТКІЗУ', title:'Маңызды заттар —<br>қолдан қолға.', description:'Құжаттар, сыйлықтар мен сәлемдемелер. Курьерлік жеткізуге тапсырыс беріңіз: қайдан алып, қайда жеткізу керегін көрсетіңіз.', features:['Қосымшадан жіберу','Жіберуші мен алушының мекенжайлары','Тапсырыс мәліметтері бір жерде'], cta:'Курьермен жіберу', icon:'box' },
    shops: { category:'ДҮКЕНДЕРДЕН ТАПСЫРЫС', title:'Сатып алу тізімі.<br>Артық жолсыз.', description:'Қосымшадан қолжетімді дүкен мен қажетті тауарларды таңдаңыз. Күнделікті сатып алуларыңыз — мекенжайыңызға жеткізіледі.', features:['Мекенжайыңыз бойынша дүкендер','Қосымшадан тауар таңдау','Жеткізуге тапсырыс беру'], cta:'Дүкендерді қарау', icon:'bag' },
    pharmacy: { category:'ЖАҚЫН ЖЕРДЕГІ ДӘРІХАНАЛАР', title:'Өзіңіз бен<br>жақындарыңызға қамқорлық.', description:'Qaztasymal-дан қолжетімді дәріханаларды тауып, ассортиментін қараңыз. Тапсырыс беру мүмкіндігін қосымшадан тексеріңіз.', features:['Қолжетімді дәріханалар бір бөлімде','Ассортимент қосымшада','Мекенжайыңызға тапсырыс'], cta:'Дәріханаларға өту', icon:'pill' },
    food: { category:'МЕЙРАМХАНАЛАРДАН ЖЕТКІЗУ', title:'Бүгін сүйікті<br>мейрамханаңыз дайындайды.', description:'Үйдегі таңғы ас, кеңседегі түскі ас немесе жақындарыңызбен кешкі ас. Қосымшадан мейрамхана мен мәзірдегі тағамдарды таңдаңыз.', features:['Мекенжайыңыз бойынша мейрамханалар','Мәзір және тапсырыс беру','Дастарханыңызға жеткізу'], cta:'Дәмді тағам таңдау', icon:'food' }
  }
};

const ru = {};
document.querySelectorAll('[data-i18n]').forEach(el => { ru[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll('[data-i18n-aria]').forEach(el => { ru[el.dataset.i18nAria] = el.getAttribute('aria-label'); });
document.querySelectorAll('[data-i18n-alt]').forEach(el => { ru[el.dataset.i18nAlt] = el.alt; });
const dialog = document.getElementById('download-dialog');
const servicePanel = document.getElementById('service-panel');
const metaDescription = document.querySelector('meta[name="description"]');
const ruMeta = { title: document.title, description: metaDescription.content };
let lang = 'ru';
let selectedService = 'taxi';
let selectedApp = 'client';
let toastTimer;

function updateService(service) {
  selectedService = service;
  if (!servicePanel) return;
  const item = services[lang][service];
  document.querySelectorAll('[data-service]').forEach(button => {
    const active = button.dataset.service === service;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  const panel = document.getElementById('service-panel');
  panel.setAttribute('aria-labelledby', `tab-${service}`);
  panel.dataset.active = service;
  document.getElementById('service-category').textContent = item.category;
  document.getElementById('service-title').innerHTML = item.title;
  document.getElementById('service-description').textContent = item.description;
  document.getElementById('service-features').replaceChildren(...item.features.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  document.getElementById('service-cta').textContent = item.cta;
  document.querySelector('#route-icon use').setAttribute('href', `#i-${item.icon}`);
}

function updateApp(app) {
  selectedApp = app;
  if (!dialog) return;
  const business = app === 'business';
  document.querySelectorAll('[data-app]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.app === app)));
  const appName = business ? 'QaztasymalPro' : 'Qaztasymal';
  document.getElementById('dialog-title').textContent = lang === 'kk' ? `${appName} жүктеңіз` : `Скачайте ${appName}`;
  document.getElementById('dialog-description').textContent = business
    ? (lang === 'kk' ? 'Дүкендер мен мейрамханаларға арналған қосымша. Құрылғыңызға сәйкес дүкенді таңдаңыз.' : 'Приложение для магазинов и ресторанов. Выберите магазин для вашего устройства.')
    : (lang === 'kk' ? 'Қосымшалар дүкенін таңдаңыз немесе телефон камерасын QR-кодқа бағыттаңыз.' : 'Выберите магазин приложений или наведите камеру телефона на QR-код.');
  dialog.dataset.app = app;
  document.getElementById('dialog-qr').hidden = business;
  document.getElementById('dialog-apple').href = business ? 'https://apps.apple.com/kz/app/qaztasymalpro/id6751494692' : 'https://apps.apple.com/kz/app/qaztasymal-kz/id6473836611';
  document.getElementById('dialog-google').href = business ? 'https://play.google.com/store/apps/details?id=com.thousand.qaztasymalpro' : 'https://play.google.com/store/apps/details?id=com.thousand.qaztasymal';
  document.querySelector('.dialog-icon use').setAttribute('href', business ? '#i-store' : '#i-car');
}

function setLanguage(next, persist = true) {
  lang = next === 'kk' ? 'kk' : 'ru';
  const dictionary = lang === 'kk' ? kz : ru;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { if (dictionary[el.dataset.i18n] !== undefined) el.innerHTML = dictionary[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { if (dictionary[el.dataset.i18nAria]) el.setAttribute('aria-label', dictionary[el.dataset.i18nAria]); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { if (dictionary[el.dataset.i18nAlt]) el.alt = dictionary[el.dataset.i18nAlt]; });
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  document.querySelector('.language-switch').setAttribute('aria-label', lang === 'kk' ? 'Тілді таңдау' : 'Выбор языка');
  document.querySelector('.dialog-tabs')?.setAttribute('aria-label', lang === 'kk' ? 'Қосымшаны таңдау' : 'Выбор приложения');
  const root = document.documentElement;
  document.title = (lang === 'kk' && root.dataset.titleKk) || ruMeta.title;
  metaDescription.content = (lang === 'kk' && root.dataset.descriptionKk) || ruMeta.description;
  updateService(selectedService);
  updateApp(selectedApp);
  const product = document.querySelector('.desktop-nav a[aria-current]')?.textContent;
  const waText = lang === 'kk'
    ? `Сәлеметсіз бе! Qaz Group сайтынан жазып отырмын${product ? `, ${product} қызықтырады` : ''}.`
    : `Здравствуйте! Пишу с сайта Qaz Group${product ? `, интересует ${product}` : ''}.`;
  document.querySelectorAll('[data-wa]').forEach(link => { link.href = `https://wa.me/77768534990?text=${encodeURIComponent(waText)}`; });
  if (persist) {
    try { localStorage.setItem('qaztasymal-language', lang); } catch (_) { /* Language works without local storage. */ }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
}

document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
const serviceButtons = [...document.querySelectorAll('[data-service]')];
serviceButtons.forEach((button, index) => {
  button.addEventListener('click', () => updateService(button.dataset.service));
  button.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % serviceButtons.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + serviceButtons.length) % serviceButtons.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = serviceButtons.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    const target = serviceButtons[next];
    updateService(target.dataset.service);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  });
});

function closeMenu() {
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
  document.getElementById('mobile-menu').hidden = true;
}
document.querySelector('.menu-toggle').addEventListener('click', event => {
  const expanded = event.currentTarget.getAttribute('aria-expanded') === 'true';
  event.currentTarget.setAttribute('aria-expanded', String(!expanded));
  document.getElementById('mobile-menu').hidden = expanded;
});
document.querySelectorAll('#mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
matchMedia('(min-width:761px)').addEventListener('change', event => { if(event.matches) closeMenu(); });

document.querySelectorAll('[data-download]').forEach(button => button.addEventListener('click', () => {
  closeMenu();
  updateApp(button.dataset.download);
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}));
document.querySelectorAll('[data-app]').forEach(button => button.addEventListener('click', () => updateApp(button.dataset.app)));
if (dialog) {
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if(event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
}

document.querySelectorAll('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => {
  if(detail.open) document.querySelectorAll('.faq-list details').forEach(other => { if(other !== detail) other.open = false; });
}));

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
}
document.getElementById('copy-bin').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('240140010693');
    showToast(lang === 'kk' ? 'БСН көшірілді' : 'БИН скопирован');
  } catch (_) { showToast(lang === 'kk' ? 'БСН: 240140010693' : 'БИН: 240140010693'); }
});

const REQUEST_ENDPOINT = 'https://formsubmit.co/ajax/qaztasymal.kz@gmail.com';

// Formats Kazakhstan numbers as +7 (777) 123-45-67. Accepts 8…, +7…, a pasted 10-digit number, and an 8 or +7 typed into the pre-filled "+7 (".
function formatPhone(value) {
  const plus = value.lastIndexOf('+');
  if (plus > 0) value = value.slice(plus); // user started typing their own +7
  let digits = value.replace(/\D/g, '');
  if (!digits) return value.includes('+') ? '+' : '';
  if (value.trim().startsWith('+') || (digits.length === 11 && /^[78]/.test(digits))) digits = digits.slice(1); // drop country code
  if (digits[0] === '8') digits = digits.slice(1); // KZ numbers never start with 8 after +7
  const rest = digits.slice(0, 10);
  if (!rest) return '+7 (';
  let out = `+7 (${rest.slice(0, 3)}`;
  if (rest.length > 3) out += `) ${rest.slice(3, 6)}`;
  if (rest.length > 6) out += `-${rest.slice(6, 8)}`;
  if (rest.length > 8) out += `-${rest.slice(8, 10)}`;
  return out;
}
document.querySelectorAll('[data-phone-mask]').forEach(input => {
  input.addEventListener('input', () => { input.value = formatPhone(input.value); });
  input.addEventListener('focus', () => { if (!input.value) input.value = '+7 ('; });
  input.addEventListener('blur', () => { if (input.value === '+7 (') input.value = ''; });
});

document.querySelectorAll('[data-request-form]').forEach(form => form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  const button = form.querySelector('[type=submit]');
  const fields = new FormData(form);
  if (fields.get('_honey')) return; // hidden field: only bots fill it
  const say = (state, ru, kk) => { status.dataset.state = state; status.textContent = lang === 'kk' ? kk : ru; };
  const products = fields.getAll('product');
  if (!products.length) {
    say('error', 'Выберите, что вас интересует.', 'Сізді не қызықтыратынын таңдаңыз.');
    form.querySelector('[name=product]').focus();
    return;
  }
  const request = { name: fields.get('name').trim(), phone: fields.get('phone').trim(), product: products.join(', '), message: fields.get('message').trim() };
  button.disabled = true;
  say('', 'Отправляем…', 'Жіберілуде…');
  try {
    const response = await fetch(REQUEST_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...request, page: location.pathname, language: lang, _subject: `Заявка с сайта: ${request.product}`, _template: 'table' })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message || `HTTP ${response.status}`);
    form.reset();
    say('ok', 'Спасибо! Заявка отправлена — мы скоро свяжемся с вами.', 'Рахмет! Өтінім жіберілді — жақында хабарласамыз.');
  } catch (error) {
    console.warn('Request form:', error.message);
    // Keep the request: hand the filled-in text over to WhatsApp instead.
    const text = `Заявка с сайта Qaz Group\nИнтересует: ${request.product}\nИмя: ${request.name}\nТелефон: ${request.phone}${request.message ? `\nКомментарий: ${request.message}` : ''}`;
    say('error', 'Не удалось отправить заявку. ', 'Өтінім жіберілмеді. ');
    const link = document.createElement('a');
    link.href = `https://wa.me/77768534990?text=${encodeURIComponent(text)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = lang === 'kk' ? 'WhatsApp арқылы жіберу →' : 'Отправить в WhatsApp →';
    status.append(link);
  } finally { button.disabled = false; }
}));

window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 10), { passive: true });
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.remove('awaiting'); observer.unobserve(entry.target); }
  }), { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('awaiting'); observer.observe(el); }
  });
}
let initialLanguage = new URLSearchParams(location.search).get('lang');
if (!initialLanguage) { try { initialLanguage = localStorage.getItem('qaztasymal-language'); } catch (_) {} }
setLanguage(initialLanguage || 'ru', false);
document.getElementById('year').textContent = new Date().getFullYear();
