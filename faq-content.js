// Owner-approved questions.
const faqContent={
  "ru": [
    {
      "id": "q01",
      "category": "villa",
      "question": "Villa Indah — отдельная вилла или часть отеля?",
      "answer": "Villa Indah — отдельная вилла на территории курорта Karma Kandara. Вы проживаете в собственном доме с бассейном и имеете доступ к общим зонам курорта.",
      "needsConfirmation": false
    },
    {
      "id": "q03",
      "category": "villa",
      "question": "Есть ли Wi-Fi для удалённой работы?",
      "answer": "На вилле есть Wi-Fi.",
      "needsConfirmation": false
    },
    {
      "id": "q04",
      "category": "villa",
      "question": "У виллы есть собственный бассейн?",
      "answer": "Да, бассейн виллы предназначен только для проживающих в ней гостей. Бассейн курорта Karma Kandara — отдельный общий объект.",
      "needsConfirmation": false
    },
    {
      "id": "q07",
      "category": "resort",
      "question": "Включён ли доступ к пляжу?",
      "answer": "Доступ к пляжу входит в условия проживания. Еда, напитки и отдельные услуги пляжного клуба оплачиваются дополнительно.",
      "needsConfirmation": false
    },
    {
      "id": "q09",
      "category": "resort",
      "question": "Как спуститься к Karma Beach?",
      "answer": "Пляж расположен у подножия утёса. Порядок спуска организует курорт: лифт или лестница. Маршрут может меняться из-за эксплуатационных или погодных условий.",
      "needsConfirmation": false
    },
    {
      "id": "q10",
      "category": "resort",
      "question": "Включены ли рестораны и спа в проживание?",
      "answer": "Рестораны, напитки, спа-процедуры и другие дополнительные услуги оплачиваются отдельно.",
      "needsConfirmation": false
    },
    {
      "id": "q23",
      "category": "resort",
      "question": "Есть ли на территории резорта Kids Garden?",
      "answer": "Да, на территории резорта есть Kids Garden, который работает без выходных.",
      "needsConfirmation": false
    },
    {
      "id": "q11",
      "category": "stay",
      "question": "Включены ли уборка и смена белья?",
      "answer": "В стоимость проживания включена ежедневная уборка виллы.",
      "needsConfirmation": true
    },
    {
      "id": "q12",
      "category": "stay",
      "question": "Можно ли заказать завтрак?",
      "answer": "Завтрак можно заказать из ресторана за дополнительную стоимость.",
      "needsConfirmation": false
    },
    {
      "id": "q13",
      "category": "stay",
      "question": "Можно ли заказать трансфер из аэропорта?",
      "answer": "Трансфер из/в аэропорт можно заказать за дополнительную стоимость. Заранее согласуйте доступность, стоимость, место встречи и количество пассажиров. Детали рейса потребуются при оформлении поездки.",
      "needsConfirmation": true
    },
    {
      "id": "q15",
      "category": "booking",
      "question": "Как узнать доступность и забронировать виллу?",
      "answer": "Заполните форму или напишите по email в разделе «Контакты»: укажите даты поездки и количество гостей. Доступность, стоимость и условия согласуются в переписке. Проживание подтверждается ваучером отеля; запрос сам по себе не является бронированием.",
      "needsConfirmation": true
    },
    {
      "id": "q18",
      "category": "booking",
      "question": "Нужна ли предоплата и как оплатить проживание?",
      "answer": "Для подтверждения бронирования требуется полная оплата стоимости проживания — 100%. Порядок оплаты и реквизиты направляются в письменном подтверждении.",
      "needsConfirmation": false
    }
  ],
  "en": [
    {
      "id": "q01",
      "category": "villa",
      "question": "Is Villa Indah a separate villa or part of the hotel?",
      "answer": "Villa Indah is a separate villa within the Karma Kandara resort grounds. You have your own home and pool, with access to the resort’s shared areas.",
      "needsConfirmation": false
    },
    {
      "id": "q03",
      "category": "villa",
      "question": "Is there Wi-Fi for remote work?",
      "answer": "The villa has Wi-Fi.",
      "needsConfirmation": false
    },
    {
      "id": "q04",
      "category": "villa",
      "question": "Does the villa have its own swimming pool?",
      "answer": "Yes. The villa pool is exclusively for guests staying in the villa. The Karma Kandara resort pool is a separate shared facility.",
      "needsConfirmation": false
    },
    {
      "id": "q07",
      "category": "resort",
      "question": "Is beach access included?",
      "answer": "Beach access is included in your stay. Food, drinks and certain beach club services are charged separately.",
      "needsConfirmation": false
    },
    {
      "id": "q09",
      "category": "resort",
      "question": "How do we get down to Karma Beach?",
      "answer": "The beach is at the foot of the cliffs. The resort organises access by lift or stairs. The route may change for operational or weather-related reasons.",
      "needsConfirmation": false
    },
    {
      "id": "q10",
      "category": "resort",
      "question": "Are restaurants and spa treatments included?",
      "answer": "Restaurants, drinks, spa treatments and other additional services are charged separately.",
      "needsConfirmation": false
    },
    {
      "id": "q23",
      "category": "resort",
      "question": "Is there a Kids Garden at the resort?",
      "answer": "Yes, the resort has a Kids Garden that is open every day.",
      "needsConfirmation": false
    },
    {
      "id": "q11",
      "category": "stay",
      "question": "Are housekeeping and linen changes included?",
      "answer": "Daily villa housekeeping is included in the accommodation price.",
      "needsConfirmation": true
    },
    {
      "id": "q12",
      "category": "stay",
      "question": "Can we order breakfast?",
      "answer": "Breakfast can be ordered from the restaurant at an additional charge.",
      "needsConfirmation": false
    },
    {
      "id": "q13",
      "category": "stay",
      "question": "Can we arrange an airport transfer?",
      "answer": "Transfers to and from the airport can be arranged at an additional charge. Agree availability, price, meeting point and passenger numbers in advance. Flight details are needed when arranging the journey.",
      "needsConfirmation": true
    },
    {
      "id": "q15",
      "category": "booking",
      "question": "How do I check availability and book?",
      "answer": "Fill in the form or email us through the Contacts section with your travel dates and guest count. Availability, price and terms are agreed in correspondence. A hotel voucher confirms the stay; an enquiry alone is not a booking.",
      "needsConfirmation": true
    },
    {
      "id": "q18",
      "category": "booking",
      "question": "Is advance payment required and how can I pay?",
      "answer": "Full payment of the accommodation price — 100% — is required to confirm the booking. Payment instructions and details are provided in writing.",
      "needsConfirmation": false
    }
  ],
  "es": [
    {
      "id": "q01",
      "category": "villa",
      "question": "¿Villa Indah es independiente o forma parte del hotel?",
      "answer": "Villa Indah es una villa independiente dentro del recinto de Karma Kandara. Disponéis de vuestra propia casa y piscina, con acceso a las zonas comunes del resort.",
      "needsConfirmation": false
    },
    {
      "id": "q03",
      "category": "villa",
      "question": "¿Hay Wi-Fi para trabajar a distancia?",
      "answer": "La villa dispone de Wi-Fi.",
      "needsConfirmation": false
    },
    {
      "id": "q04",
      "category": "villa",
      "question": "¿La villa tiene piscina propia?",
      "answer": "Sí. La piscina de la villa es solo para quienes se alojan en ella. La piscina de Karma Kandara es una instalación compartida independiente.",
      "needsConfirmation": false
    },
    {
      "id": "q07",
      "category": "resort",
      "question": "¿Está incluido el acceso a la playa?",
      "answer": "El acceso a la playa está incluido en la estancia. La comida, las bebidas y determinados servicios del club de playa se pagan aparte.",
      "needsConfirmation": false
    },
    {
      "id": "q09",
      "category": "resort",
      "question": "¿Cómo se baja a Karma Beach?",
      "answer": "La playa está al pie del acantilado. El resort organiza el acceso por ascensor o escaleras. El recorrido puede cambiar por motivos operativos o meteorológicos.",
      "needsConfirmation": false
    },
    {
      "id": "q10",
      "category": "resort",
      "question": "¿Están incluidos los restaurantes y el spa?",
      "answer": "Los restaurantes, las bebidas, los tratamientos de spa y otros servicios adicionales se pagan aparte.",
      "needsConfirmation": false
    },
    {
      "id": "q23",
      "category": "resort",
      "question": "¿Hay un Kids Garden en el resort?",
      "answer": "Sí, el resort cuenta con un Kids Garden que abre todos los días.",
      "needsConfirmation": false
    },
    {
      "id": "q11",
      "category": "stay",
      "question": "¿Están incluidos la limpieza y el cambio de sábanas?",
      "answer": "La limpieza diaria de la villa está incluida en el precio del alojamiento.",
      "needsConfirmation": true
    },
    {
      "id": "q12",
      "category": "stay",
      "question": "¿Podemos pedir desayuno?",
      "answer": "El desayuno se puede pedir al restaurante con un coste adicional.",
      "needsConfirmation": false
    },
    {
      "id": "q13",
      "category": "stay",
      "question": "¿Podemos solicitar traslado desde el aeropuerto?",
      "answer": "Los traslados desde y hacia el aeropuerto se pueden organizar con un coste adicional. Acordad de antemano la disponibilidad, el precio, el punto de encuentro y el número de pasajeros. Los datos del vuelo se necesitan al organizar el traslado.",
      "needsConfirmation": true
    },
    {
      "id": "q15",
      "category": "booking",
      "question": "¿Cómo consultamos disponibilidad y reservamos?",
      "answer": "Completad el formulario o escribid al email de Contacto con las fechas y el número de huéspedes. La disponibilidad, el precio y las condiciones se acuerdan por escrito. El bono del hotel confirma la estancia; una consulta no constituye una reserva.",
      "needsConfirmation": true
    },
    {
      "id": "q18",
      "category": "booking",
      "question": "¿Se necesita anticipo y cómo podemos pagar?",
      "answer": "Para confirmar la reserva se requiere el pago completo del alojamiento: el 100%. Las instrucciones y los datos de pago se facilitan por escrito.",
      "needsConfirmation": false
    }
  ]
};
const faqUi={
  "ru": {
    "faqEyebrow": "ПЕРЕД ПОЕЗДКОЙ",
    "faqTitle": "Частые вопросы",
    "faqDescription": "О вилле, услугах курорта и условиях бронирования.",
    "faqTop": "Основные вопросы",
    "faqAll": "Все 12 вопросов",
    "faqLess": "Показать основные вопросы",
    "faqOtherTitle": "Остались вопросы?",
    "faqOtherCopy": "Напишите нам, чтобы уточнить условия и доступность на ваши даты.",
    "faqContact": "Перейти к контактам",
    "faqNav": "Вопросы",
    "categories": {
      "villa": "Вилла",
      "resort": "Курорт и пляж",
      "stay": "Услуги и заезд",
      "booking": "Бронирование и оплата"
    }
  },
  "en": {
    "faqEyebrow": "GOOD TO KNOW",
    "faqTitle": "Frequently asked questions",
    "faqDescription": "About the villa, resort facilities and booking terms.",
    "faqTop": "Essential questions",
    "faqAll": "View all 12 questions",
    "faqLess": "Show essential questions",
    "faqOtherTitle": "Have another question?",
    "faqOtherCopy": "Contact us to discuss the details and availability for your dates.",
    "faqContact": "Go to contacts",
    "faqNav": "Questions",
    "categories": {
      "villa": "The villa",
      "resort": "Resort & beach",
      "stay": "Services & arrival",
      "booking": "Booking & payment"
    }
  },
  "es": {
    "faqEyebrow": "ANTES DEL VIAJE",
    "faqTitle": "Preguntas frecuentes",
    "faqDescription": "Sobre la villa, los servicios del resort y las condiciones de reserva.",
    "faqTop": "Preguntas principales",
    "faqAll": "Ver las 12 preguntas",
    "faqLess": "Ver preguntas principales",
    "faqOtherTitle": "¿Tenéis otra pregunta?",
    "faqOtherCopy": "Contactad para consultar los detalles y la disponibilidad para vuestras fechas.",
    "faqContact": "Ir a contacto",
    "faqNav": "Preguntas",
    "categories": {
      "villa": "La villa",
      "resort": "Resort y playa",
      "stay": "Servicios y llegada",
      "booking": "Reserva y pago"
    }
  }
};
const faqPreviewIds=["q01", "q04", "q07", "q15", "q18", "q03", "q11", "q13", "q23"];
for(const [language,ui] of Object.entries(faqUi)){const {categories,...labels}=ui;Object.assign(copy[language],labels)}
