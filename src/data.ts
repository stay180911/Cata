import { TotemAnimal, GeobosqueAlert, LearningModule, DonationProject, Region } from "./types";

export const TOTEM_ANIMALS: TotemAnimal[] = [
  {
    id: "bear",
    name: "Oso de anteojos",
    scientificName: "Tremarctos ornatus",
    description: "Único oso de Sudamérica, ayuda a dispersar semillas en los bosques de neblina andinos para sembrar vida.",
    habitat: "Bosques nublados de los Andes",
    vulnerableStatus: "Vulnerable (Lista Roja UICN)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkOraiagQOWPioe0LeY82_cC4mLPPHNyZg-kvzD0Wxsy5S5txl6yPfAd9uaihfoaAaXweCcUuhNqSNGf1LPnAhpuiGyCcOwv3xAFUFEJ2KOLDem7YSEx9VM4Ad3geDdX9iBIh-KOLWCzPWO9aP-PxJGBfgR-BAhX5S-op5tUo9XsJ5VUboxhr29r4kwFiaJhnUjIZc4WxR57-gWr7LUuSG0baIgnl3czOyTi7dlAM3mbBi-hszgmgMyg"
  },
  {
    id: "dolphin",
    name: "Delfín rosado",
    scientificName: "Inia geoffrensis",
    description: "Místico habitante de los ríos amazónicos, es el termómetro de la salud de las aguas y bosques inundables.",
    habitat: "Ríos de la cuenca Amazónica",
    vulnerableStatus: "En Peligro (Lista Roja UICN)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd4wPLD9Vlm9dqnmImgu5Ukkm8HGDmYcL6tlLA6It3Bbtdq9LbRc9h2n2rZ0W8pBGOupjq8stTpZTOyCLThfmhJ3eW4D6-0nzTcCwo83mkK3XvousybdS-cZuyjx9YIYkM7F1ucwrAryL64azAMUkN-LceN8NlFVrHUbjkcERc2U7u8TcrVtP-iA9XTDK6OBmHsS-dn_iLdwilxLiHGtVHMoNwufxdCD8GUA0uL4VB0WLPD8GvNkNOkA"
  },
  {
    id: "frog",
    name: "Rana del Titicaca",
    scientificName: "Telmatobius culeus",
    description: "Anfibio gigante de respiración cutánea que vive en las profundidades de nuestro gran lago sagrado.",
    habitat: "Lago Titicaca (Puno)",
    vulnerableStatus: "En Peligro Crítico (Lista Roja UICN)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw3b3ie-fs3c1OEhwr4tbSKk3EhJprr1xxmU8-l0UhQXx6tDSYF9MVYPSd1TksbunPTQaX5wd1QBf_grRYG0cOvs5Wq3g0FeoNCCIVosxLu-6lA0uDvScD5LtDichY7qu462tgpAe7uPA1kNKX2uItzPATkzXf6LkD0OJpduxOWIIUC5wy_O82RzV11A5-2UiCAyPFnuZ9jtmqbDVDaJLAORixhDG2gBp_F3Zis2TPB4j1mLi6553upg"
  },
  {
    id: "cock",
    name: "Gallito de las rocas",
    scientificName: "Rupicola peruvianus",
    description: "Ave nacional de plumaje encendido que danza entre los helechos gigantes de los bosques lluviosos alta andinos.",
    habitat: "Bosques de neblina (Yungas)",
    vulnerableStatus: "Preocupación Menor (En declive local)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVz71omwHT28iKXRQJRroLoEH8SiV57MjXNbmWy3JdP86yqyvSbLoiC4MDEME2OJ9fhG18wGXUPAxnmkxStG5hjLkXtH5XWOWJaqLL8y75JhF7DYRl3oQJzmpqXTPrEuHC66KQdzmk_XaQcFDKXxHfK2GkH7o8gdCCUYp2wnIkMTKhkCfYmC7NT5b1ntO391HKJC0KISobsvUDesUO6DYze83MNdnIxegnpYAq1YSpM_2Hkmi9hNdUpg"
  },
  {
    id: "vicuna",
    name: "Vicuña andina",
    scientificName: "Vicugna vicugna",
    description: "Elegante camélido silvestre de lana finísima que pastorea libre en las frías altiplanicies de la puna.",
    habitat: "Pajonales de Puna a gran altitud",
    vulnerableStatus: "Protegido por el Estado Peruano",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRXlRP7KowJupbJArDWQAAKxK1LNqZzvOH7eguMwOBfd9mYZJ2Th1wNJmz_h7fWgapsMihce9C0kIo3kBBlvgjWQqMWartWDFj89ScTBwO0oaMZmg2WrUDFRXmr8Nr_5xQaTrjE--UlQLmqjXCtjUiW1wNb_bIfKhikm2ZJcsB7M_MR0eiII_C-f9naD4EPRcORKMqdlIq_HIRRqWOCegyYTUuHxbzJZgnEUZgzutpaISmzD4veWhmDw"
  }
];

export const GEOBOSQUE_ALERTS: GeobosqueAlert[] = [
  {
    id: "alert-1",
    region: "Selva",
    department: "Madre de Dios",
    lossAreaHectares: 12.4,
    dateDetected: "Hace 10 minutos (Tiempo Real)",
    intensity: "Crítica",
    coordinates: "12°35'S, 69°11'W"
  },
  {
    id: "alert-2",
    region: "Selva",
    department: "Ucayali",
    lossAreaHectares: 5.8,
    dateDetected: "Hace 2 horas (Tiempo Real)",
    intensity: "Media",
    coordinates: "08°22'S, 74°31'W"
  },
  {
    id: "alert-3",
    region: "Sierra",
    department: "Cusco (Bosques de Queñua)",
    lossAreaHectares: 3.1,
    dateDetected: "Hoy 08:30 AM",
    intensity: "Baja",
    coordinates: "13°31'S, 71°58'W"
  },
  {
    id: "alert-4",
    region: "Costa",
    department: "Piura (Bosques Secos)",
    lossAreaHectares: 8.9,
    dateDetected: "Ayer 15:45 PM",
    intensity: "Crítica",
    coordinates: "05°11'S, 80°38'W"
  }
];

export const LEARNING_MODULES: LearningModule[] = [
  // COSTA
  {
    id: "costa-1",
    region: "Costa",
    title: "Módulo 1: Algarrobos en Peligro",
    order: 1,
    unlocked: true,
    completed: false,
    publishedYear: 2025, // Free (within 3 years)
    generalDescription: "Aprende sobre los misteriosos Bosques Secos del norte del Perú, un ecosistema costero único que desafía la sequía pero sufre por la codicia humana.",
    deforestation5Years: "Durante los últimos 5 años, Piura y Lambayeque han perdido más del 15% de sus bosques secos nativos de algarrobo debido a la tala ilegal para producir carbón de uso gastronómico.",
    causeEffectFactors: [
      {
        cause: "Tala ilegal de algarrobos antiguos para abastecer a restaurantes urbanos con carbón vegetal de cocción lenta.",
        effect: "Desertificación acelerada del suelo, pérdida de hábitats de la pava aliblanca y sequedad total de fuentes subterráneas de agua."
      }
    ],
    activePrograms: [
      {
        name: "Proyecto Algarrobo Sostenible (SERFOR)",
        type: "gubernamental",
        role: "Monitoreo satelital de quemas forestales y multas severas a transportistas de carbón ilegal."
      },
      {
        name: "Guardianes del Algarrobo (EcoBosques)",
        type: "ong",
        role: "Reforestación comunitaria y patrullaje ciudadano nocturno en zonas críticas de Piura."
      }
    ],
    actorsRoles: [
      { actor: "Autoridades de SERFOR", role: "Vigilar las rutas de transporte y certificar orígenes forestales." },
      { actor: "Restaurantes de Pollo a la Brasa", role: "Transicionar obligatoriamente hacia hornos eléctricos o carbón de plantación certificada." },
      { actor: "Escuelas Locales", role: "Crear almácigos escolares de algarrobo para recuperar el bosque seco." }
    ],
    curiousFacts: [
      "Las raíces del algarrobo pueden cavar hasta 60 metros bajo el desierto buscando agua subterránea profunda.",
      "El fruto del algarrobo, la algarrobina, es un superalimento andino-costeño repleto de hierro y proteínas."
    ],
    homeSolutions: [
      "Si visitas pollerías o parrillas, pregunta y exige que utilicen carbón ecológico o certificado por SERFOR.",
      "Crea un repelente orgánico casero con hojas secas en lugar de encender fogatas en campos secos."
    ],
    evidenceSource: "Informe Anual de Monitoreo de Cobertura de Bosques Secos de la Costa Norte - MINAM Peru",
  },
  {
    id: "costa-2",
    region: "Costa",
    title: "Módulo 2: Manglares y Fronteras de Agua",
    order: 2,
    unlocked: false,
    completed: false,
    publishedYear: 2021, // Vintage warning (older than 3 years)
    generalDescription: "Explora los santuarios hidrobiológicos de Tumbes, donde las raíces de los manglares se trenzan entre agua dulce y salada para proteger la línea costera.",
    deforestation5Years: "La expansión descontrolada de pozas langostineras industriales entre 2018 y 2022 causó la pérdida de franjas críticas de manglar, reduciendo la barrera natural contra oleajes extremos.",
    causeEffectFactors: [
      {
        cause: "Conversión ilegal del fango del manglar en piscinas gigantes de acuicultura comercial para exportación de langostinos.",
        effect: "Salinización de acuíferos de agua dulce, muerte de poblaciones de conchas negras y erosión costera destructiva por mareas."
      }
    ],
    activePrograms: [
      {
        name: "Plan Nacional de Conservación de Manglares - Sernanp",
        type: "gubernamental",
        role: "Delimitación y demarcación estricta de áreas de amortiguamiento protegidas."
      }
    ],
    actorsRoles: [
      { actor: "Extractores tradicionales de conchas", role: "Cosechar respetando las vedas biológicas estatales y reforestar raíces dañadas." },
      { actor: "Empresas Langostineras", role: "Adaptar sistemas de recirculación cerrada para no invadir áreas silvestres naturales." }
    ],
    curiousFacts: [
      "Los manglares actúan como sumideros de carbono gigantes: absorben hasta 5 veces más CO2 que un bosque terrestre común.",
      "Las raíces del mangle filtran la sal del agua marina, expulsándola activamente a través de sus hojas."
    ],
    homeSolutions: [
      "Reduce tu huella plástica costera: los manglares atrapan bolsas de plástico que asfixian las madrigueras de los cangrejos.",
      "Prepara carteles escolares de sensibilización sobre la veda del cangrejo del manglar."
    ],
    evidenceSource: "Estudio Histórico de Vulnerabilidad de los Humedales de Tumbes - Instituto de Investigaciones de la Amazonía y Costa Peruana",
    isVintageInfo: true,
  },

  // SIERRA
  {
    id: "sierra-1",
    region: "Sierra",
    title: "Módulo 1: Los Queñuales del Altiplano",
    order: 1,
    unlocked: true,
    completed: false,
    publishedYear: 2024, // Free
    generalDescription: "Sube a más de 4000 metros de altura para conocer los Bosques de Queñua, los árboles de papel que abrazan las nubes andinas y regulan nuestros ríos.",
    deforestation5Years: "La recolección de queñua para leña comunitaria y la quema descontrolada de pajonales de puna para pastoreo han destruido parches vitales de bosques de alta montaña.",
    causeEffectFactors: [
      {
        cause: "Incendios provocados de pastizales secos de puna para forzar el crecimiento de pasto nuevo para el ganado doméstico.",
        effect: "Pérdida de la esponja hídrica andina: los glaciares pierden su colchón protector de humedad y se derriten más rápido."
      }
    ],
    activePrograms: [
      {
        name: "Campaña Regional Queñua Raymi",
        type: "gubernamental",
        role: "Plantación comunitaria anual de más de 100,000 plantones de queñua en cabeceras de cuenca."
      },
      {
        name: "Proyecto ECOAN - Comunidades de Altura",
        type: "ong",
        role: "Asistencia técnica para crear viveros comunitarios y certificar áreas de conservación comunal."
      }
    ],
    actorsRoles: [
      { actor: "Comuneros Altoandinos", role: "Evitar la quema tradicional en épocas de sequía y custodiar los sembríos de altura." },
      { actor: "Municipios Provinciales", role: "Dotar a las escuelas rurales de cocinas solares o a gas para erradicar el uso de leña de queñua." }
    ],
    curiousFacts: [
      "El queñual es conocido como el 'árbol de papel' debido a que su corteza se descascara en finas láminas rojizas que lo protegen de las heladas extremas.",
      "Este árbol puede crecer en altitudes extremas de hasta 5,000 metros, donde casi ningún otro árbol sobrevive."
    ],
    homeSolutions: [
      "Apoya iniciativas de reforestación andina participando o promoviendo campañas escolares virtuales.",
      "Ahorra agua en casa: recuerda que cada gota que llega a las ciudades costeras nace gracias a la esponja de los queñuales andinos."
    ],
    evidenceSource: "Boletín de Reforestación Andina y Monitoreo Hídrico de Altura - SERFOR Peru",
  },
  {
    id: "sierra-2",
    region: "Sierra",
    title: "Módulo 2: Suelos Fértiles en Declive",
    order: 2,
    unlocked: false,
    completed: false,
    publishedYear: 2020, // Vintage warning
    generalDescription: "Aprende sobre la erosión de las laderas andinas y cómo la deforestación de arbustos nativos desprotege la cuna de la agricultura incaica.",
    deforestation5Years: "La sobreexplotación agrícola y la erradicación de matorrales de retama y cantuta entre 2017 y 2021 dejaron expuestas las laderas del Valle Sagrado a huaicos desastrosos.",
    causeEffectFactors: [
      {
        cause: "Pérdida de matorrales nativos que sujetaban las empinadas laderas de las montañas, reemplazados por cultivos de monocultivo sin terrazas.",
        effect: "Huaicos e inundaciones destructivas durante la temporada de lluvias, que barren la capa fértil del suelo andino hacia los ríos."
      }
    ],
    activePrograms: [
      {
        name: "Programa Nacional de Andenes y Suelos (Agrorural)",
        type: "gubernamental",
        role: "Rehabilitación de andenerías prehispánicas y siembra de arbustos nativos protectores."
      }
    ],
    actorsRoles: [
      { actor: "Pequeños Agricultores", role: "Retornar a prácticas de terrazas ecológicas y sembrar cercos vivos de árboles de queñua y aliso." },
      { actor: "Defensa Civil", role: "Capacitar a colegios en sistemas de alerta temprana frente a deslizamientos de tierras forestales." }
    ],
    curiousFacts: [
      "Los andenes incas no solo evitan derrumbes; también absorben el calor del sol durante el día y lo liberan de noche para proteger las raíces de las heladas.",
      "La Cantuta es la flor sagrada de los Incas y sus densas raíces ayudan a fijar el nitrógeno y compactar suelos inestables."
    ],
    homeSolutions: [
      "Aprende en casa a hacer abono orgánico (compost) para nutrir las plantas sin químicos que desgasten la tierra.",
      "Si construyes maquetas o jardines, usa terrazas para aprender cómo el agua fluye en niveles evitando la erosión del suelo."
    ],
    evidenceSource: "Estudio sobre Degradación de Suelos e Infraestructura Hidráulica Ancestral - Autoridad Nacional del Agua (ANA)",
    isVintageInfo: true,
  },

  // SELVA
  {
    id: "selva-1",
    region: "Selva",
    title: "Módulo 1: Fiebre del Oro en Madre de Dios",
    order: 1,
    unlocked: true,
    completed: false,
    publishedYear: 2025, // Free
    generalDescription: "Conoce el terrible impacto de la minería de oro ilegal en los ríos y bosques aluviales de nuestra maravillosa Amazonía del sur.",
    deforestation5Years: "Madre de Dios ha perdido más de 100,000 hectáreas de bosque primario en el último lustro, transformando paraísos verdes en desiertos de arena contaminados con mercurio.",
    causeEffectFactors: [
      {
        cause: "Uso de dragas y motores gigantescos para lavar la arena del fondo de los bosques amazónicos buscando pepitas de oro.",
        effect: "Deforestación total, desvío de cauces de ríos, envenenamiento de peces por mercurio y enfermedades neurológicas en niños de comunidades nativas."
      }
    ],
    activePrograms: [
      {
        name: "Operación Mercurio / Plan Restauración",
        type: "gubernamental",
        role: "Fuerzas armadas destruyen campamentos mineros ilegales e intervienen dragas en zonas prohibidas."
      },
      {
        name: "Proyecto Regenera - CINCIA",
        type: "ong",
        role: "Investigación científica para reforestar áreas degradadas usando biochar y plantas hiperacumuladoras de metales."
      }
    ],
    actorsRoles: [
      { actor: "Fuerzas Armadas del Perú", role: "Patrullar y desmantelar actividades delictivas en reservas nacionales." },
      { actor: "Científicos Ambientales", role: "Estudiar la siembra de árboles nativos capaces de absorber el mercurio y sanar los suelos." },
      { actor: "Consumidores Globales de Joyas", role: "Exigir oro con certificación ecológica y de procedencia ética comprobada." }
    ],
    curiousFacts: [
      "El árbol de castaña amazónica solo crece en bosques vírgenes sanos porque necesita que una abeja gigante específica polinice sus flores.",
      "Se ha descubierto que plantar guaba en suelos mineros ayuda a recuperar nutrientes rápidamente gracias a sus bacterias amigables."
    ],
    homeSolutions: [
      "Comparte la historia de la Amazonía en redes escolares: el conocimiento es el arma más fuerte contra la minería de oro ilegal.",
      "Prefiere siempre pilas recargables para evitar que el mercurio de las pilas comunes contamine el agua local de tu ciudad."
    ],
    evidenceSource: "Reporte de Monitoreo de Minería Aurífera Ilegal en la Amazonía Peruana - Proyecto MAAP (Monitoreo de la Amazonía Andina)",
  },
  {
    id: "selva-2",
    region: "Selva",
    title: "Módulo 2: Monocultivos e Invasión Verde",
    order: 2,
    unlocked: false,
    completed: false,
    publishedYear: 2021, // Vintage warning
    generalDescription: "Descubre cómo la agricultura industrial a gran escala, como la palma aceitera y el cacao industrial, devoran la selva virgen de Ucayali y Loreto.",
    deforestation5Years: "Entre 2017 y 2021, extensas corporaciones agroindustriales deforestaron más de 30,000 hectáreas de bosques de producción permanente para establecer monocultivos industriales sin permisos de cambio de uso.",
    causeEffectFactors: [
      {
        cause: "Deforestación mecanizada a gran escala de árboles milenarios para sembrar kilómetros interminables de una sola planta (palma aceitera).",
        effect: "Pérdida de la ruta migratoria de los jaguares, extinción de insectos polinizadores nativos y sequía del dosel forestal regional."
      }
    ],
    activePrograms: [
      {
        name: "Plataforma Geobosques (Minam)",
        type: "gubernamental",
        role: "Envío automático de alertas satelitales tempranas de pérdida de bosques a la fiscalía ambiental."
      }
    ],
    actorsRoles: [
      { actor: "Fiscales Ambientales (FEMA)", role: "Intervenir penalmente a los gerentes de empresas agroindustriales infractoras." },
      { actor: "Poblaciones Nativas", role: "Mapear digitalmente sus territorios ancestrales con drones para defender sus linderos de invasiones." }
    ],
    curiousFacts: [
      "Un solo bosque nativo sano alberga más de 400 especies de plantas por hectárea; una plantación de monocultivo alberga solo 1.",
      "Los árboles de la selva crean su propia lluvia al transpirar toneladas de vapor de agua diariamente a la atmósfera (los 'Ríos Voladores')."
    ],
    homeSolutions: [
      "Lee las etiquetas de los productos: prefiere chocolates, jabones y galletas libres de aceite de palma no certificado u orgánico.",
      "Dibuja y expón en tu colegio un mapa comparando la biodiversidad de un bosque vivo frente a un desierto verde de monocultivo."
    ],
    evidenceSource: "Informe Especial sobre Delitos de Deforestación por Agronegocios - Defensoría del Pueblo del Perú",
    isVintageInfo: true,
  }
];

export const DONATION_PROJECTS: DonationProject[] = [
  {
    id: "don-1",
    title: "Conservación Manu Sostenible",
    ongName: "ONG Conservamos por Naturaleza",
    region: "Selva",
    description: "Protección de 500 hectáreas de bosque virgen frente a invasores y taladores ilegales en el amortiguamiento del Parque Nacional del Manu. Apoya el equipamiento de patrullas nativas con GPS, drones y botas de campo.",
    achievements: "Monitoreo satelital activo de 4 cuencas de ríos y capacitación a 25 familias nativas en agroforestería de cacao silvestre.",
    rewardTotemId: "dolphin",
    rewardTotemName: "Delfín rosado",
    externalLink: "https://www.conservamos.org/proyectos/manu",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDF7CFEm0AOmo3sxDEgwRZMl-FQf-9tGrlT8arC92d70WCaN0bm6KDWG0ifqxrbQhUPVSp_E9pAGtDRJMKJD1sEfr1zrx7euJPKuqjQ_0qdUCZBwrXke_GfBnoxUPkug8j6RpPgn93kVoe5vmzA7-y65ljhsrp8fEQpD9_n4FEQlWfIDKO6iVMb_xuHMNbjqE65YWO9zWWqWaoS_m2mY_53dQJc8_RJ1QRCSgSM7F6wVDdwyovmhseBlA"
  },
  {
    id: "don-2",
    title: "Andes Verdes: Siembra de Agua",
    ongName: "Asociación Ecosistemas Andinos (ECOAN)",
    region: "Sierra",
    description: "Restauración de cabeceras de cuenca andinas mediante la siembra de bosques protectores de queñual a más de 4200 metros sobre el nivel del mar. Esto crea esponjas hídricas naturales que aseguran el suministro de agua.",
    achievements: "Más de 500,000 árboles plantados con la participación comunal y escolar de los distritos andinos de Cusco y Ayacucho.",
    rewardTotemId: "bear",
    rewardTotemName: "Oso de anteojos",
    externalLink: "https://www.ecoanperu.org/reforestacion",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_l6bZzSRQaklUXYDkD2jJCawv6qji1q4jrMtW2O_BqIOww2ITtPmsKdJQiWvas79DvE9sMs-9c1GDRZP3fbbTFqDotrARg3kqIfLpvHLIrRYv9BqLaUA1n5jxxxyTZT2dELHpu2tUxpEIVIces5IunG4C1mJofDewFoxahWGoowxbOC8pfdQ6eiE9HnUXg2eGRpyNOf35LRO9u6rHc3DTBweE9FfyEt9-6vJQzHFH0uAxn5PhNYv8A"
  },
  {
    id: "don-3",
    title: "Bosque Seco Fuerte y Sano",
    ongName: "Santuario Histórico Bosques de Pómac",
    region: "Costa",
    description: "Recuperación de áreas degradadas del algarrobal norteño mediante la creación de cercos vivos y la siembra manual de semillas de algarrobo y sapote, previniendo el avance destructivo del desierto costeño.",
    achievements: "120 hectáreas de desierto seco recuperadas con bosques jóvenes de algarrobo y protección directa del hábitat del cortarrama peruano.",
    rewardTotemId: "frog",
    rewardTotemName: "Rana del Titicaca",
    externalLink: "https://www.sernanp.gob.pe/pomac-donativos",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrnAMbPd5KftlyJiOtg_fLdKygdnbCH--JPXQtQt5IQTqjy2fDrLmqarpNA2mD2xG35b6YUWGD2NzcrBm9LxVml1ptRkjhvnEnGSh1ImKcXA03TF2M6yvIZDfq68fy0Khq-GCx5-gtPQqf-CkWsTcOvDv6RWhBrolTVPb7igGmES3RB6SsOW3cgiO4mlyRFlduIk5izNNgPrFMpW49hA5gc9E6aciD22TuRMv-2TI9MmwZRm4_qlzXrw"
  }
];

export const TRANSLATIONS: Record<string, Record<string, string>> = {
  es: {
    title: "Cata - Guardiana Ambiental",
    adventure_register: "Registro de Aventura",
    prepare_backpack: "Prepara tu mochila de guardián",
    subtitle: "Únete a la expedición escolar ambiental para curar los bosques del Perú con Cata.",
    name_label: "¿Cómo te llamas?",
    age_label: "¿Cuántos años tienes?",
    email_label: "Tu correo electrónico o de contacto",
    info_format_label: "¿Cómo quieres organizar la información?",
    format_short: "Resumido (Fácil, directo y con datos rápidos)",
    format_general: "General Educativo (Profundo, ideal para proyectos escolares)",
    how_explore: "¿Cómo deseas explorar?",
    estudiantil: "Estudiantil (Módulos dinámicos, informes compartidos con tus padres)",
    familiar: "Familiar (En grupo, debates al final de módulo, max 3 gratis)",
    joven_activista: "Joven Activista / Universitario (Módulos adaptados, quizzes continuos)",
    preferred_time: "Horario de recordatorios preferido",
    study_plan_days: "Plan de Estudio (Selecciona tus días de compromiso)",
    module_intensity: "Módulos que deseas realizar diariamente",
    spirit_guide: "Elige tu Espíritu Guía (Avatar)",
    ecosystem_base: "Selecciona tu ecosistema base a germinar",
    start_adventure: "Comenzar Aventura",
    footer_accept: "Al registrarte, te comprometes a cuidar la Tierra virtual y real.",
    tutor_permission: "Autorización obligatoria del tutor",
    tutor_subtitle: "Como eres menor de 14 años, necesitamos que tu tutor valide este registro.",
    tutor_name: "Nombre completo del tutor",
    tutor_email: "Correo del tutor para reporte de avances",
    tutor_check: "Confirmo la autorización de mi tutor",
    next_goal: "Próxima Meta de Guardián",
    species: "Especies",
    missions: "Misiones",
    alert_detected: "¡ALERTA DE GEOBOSQUES DETECTADA EN TIEMPO REAL!",
    act: "Intervenir",
    warning_title: "Alerta Crítica",
    donate_action: "Solidaridad",
    play_audio: "Oír lección",
    stop_audio: "Silenciar",
    rate_normal: "Velocidad Normal",
    rate_slow: "Velocidad Despacio",
    translate_header: "Idiomas",
    evidence: "Evidencia Científica de la Región",
    solutions: "Soluciones Caseras Autónomas",
    quiz: "Cuestionario de Germinación",
    chat_with_cata: "Plática con Cata",
    my_forest: "Mi Bosque Virtual",
    library: "Biblioteca Digital",
    add_user: "Agregar participante familiar (+ $5 USD c/u)",
    vintage_alert: "Información Histórica Protegida (Más de 3 años de antigüedad). Solicita una pequeña donación para acceder a este conocimiento.",
    international_tab: "Información de Conservación Internacional",
    push_alert: "¡Cata te recuerda que tu queñual necesita agua hoy! Entra a completar tu módulo.",
    back_to_map: "Volver al Mapa",
    upload_voucher: "Subir Comprobante de Donación",
    donate_external: "Ir a Donar Externamente",
    verified_transparent: "Aportes 100% Transparentes"
  },
  en: {
    title: "Cata - Environmental Guardian",
    adventure_register: "Adventure Registration",
    prepare_backpack: "Prepare your guardian backpack",
    subtitle: "Join the school environmental expedition to heal Peru's forests with Cata.",
    name_label: "What is your name?",
    age_label: "How old are you?",
    email_label: "Your email address",
    info_format_label: "How do you want to organize information?",
    format_short: "Summarized (Easy, direct, and quick facts)",
    format_general: "Educational General (In-depth, ideal for school projects)",
    how_explore: "How do you want to explore?",
    estudiantil: "Student (Dynamic modules, reports shared with parents)",
    familiar: "Family (In groups, debate at module end, max 3 free)",
    joven_activista: "Young Activist / University (Custom modules, continuous quizzes)",
    preferred_time: "Preferred notification time",
    study_plan_days: "Study Plan (Select your commitment days)",
    module_intensity: "Modules you wish to complete daily",
    spirit_guide: "Choose your Spirit Guide (Avatar)",
    ecosystem_base: "Select your base ecosystem to germinate",
    start_adventure: "Start Adventure",
    footer_accept: "By registering, you commit to caring for the virtual and real Earth.",
    tutor_permission: "Mandatory Guardian Authorization",
    tutor_subtitle: "As you are under 14, we need your guardian to validate this registration.",
    tutor_name: "Guardian's full name",
    tutor_email: "Guardian's email for progress reports",
    tutor_check: "I confirm my guardian's authorization",
    next_goal: "Next Guardian Goal",
    species: "Species",
    missions: "Missions",
    alert_detected: "REAL-TIME GEOBOSQUES ALERT DETECTED!",
    act: "Take Action",
    warning_title: "Critical Alert",
    donate_action: "Solidarity",
    play_audio: "Read lesson",
    stop_audio: "Mute",
    rate_normal: "Normal Speed",
    rate_slow: "Slow Speed",
    translate_header: "Languages",
    evidence: "Scientific Evidence of the Region",
    solutions: "Autonomous Home Solutions",
    quiz: "Germination Quiz",
    chat_with_cata: "Chat with Cata",
    my_forest: "My Virtual Forest",
    library: "Digital Library",
    add_user: "Add family member (+ $5 USD each)",
    vintage_alert: "Historical Information Protected (Over 3 years old). Requires a small donation to access this knowledge.",
    international_tab: "International Conservation Information",
    push_alert: "Cata reminds you that your queñual tree needs water today! Log in to complete your module.",
    back_to_map: "Back to Map",
    upload_voucher: "Upload Donation Receipt",
    donate_external: "Donate Externally",
    verified_transparent: "100% Transparent Contributions"
  },
  qu: {
    title: "Cata - Sacha Kamaykuq",
    adventure_register: "Sacha Llaqta Qillqay",
    prepare_backpack: "Qipiwayta allichay sacha hampiypaq",
    subtitle: "Catawan khuska Piruw sachaq hampinapaq yachay wasi rurayman hamuy.",
    name_label: "¿Sutiyki ima?",
    age_label: "¿Hayka watayki kachkan?",
    email_label: "Chaskina maskay correo nisqa",
    info_format_label: "¿Imayna yachay qallariyta munanki?",
    format_short: "T'ipi-t'ipi (Usqay yachay)",
    format_general: "Hatun Yachay Wasipaq (Hut'u yachay sacha t'uqpapaq)",
    how_explore: "¿Imaynatam maskayta munanki?",
    estudiantil: "Yachakuq (Tayta-mamaman willayniyuq sacha hampi yachay)",
    familiar: "Ayllu Purapi (Llapa khuska rimanakunapaq, kinsa p'unchaw gratis)",
    joven_activista: "Wayna Purapi / Hatun Yachakuq (Sapa yachay tapuykunawan)",
    preferred_time: "Pachapi willaykuy munayyki",
    study_plan_days: "Yachay lulaqy (Akllay compromisoyki p'unchawkunata)",
    spirit_guide: "Rikch'ay espiritu guidingyki (Avatar)",
    ecosystem_base: "Akllay sacha suyuyki mirachinapaq",
    start_adventure: "Yachay Llaqtaman Puriy",
    footer_accept: "Qillqakuspa, pacha mamata kuyaq kanki tumpalla chaymanta cheqaqpata.",
    tutor_permission: "Tayta-mama kamachiq ari ninan",
    tutor_subtitle: "Uray chunkapis tawayuq watamanta kaspaqa, tayta-mamaykipis ari ninantam munayku.",
    next_goal: "Qatiq kusi lulaq",
    species: "Uywacha-Sachacha",
    missions: "Llamkaykuna",
    alert_detected: "¡GEOBOSQUES PACHAPI WILLAKUY RIKURIKUN!",
    act: "Llamkaykuway",
    warning_title: "Hatun Llakipakuy",
    donate_action: "Kuyapayay",
    play_audio: "Yachachiy uyarina",
    stop_audio: "Upallay",
    rate_normal: "Usqay rimay",
    rate_slow: "Allillamanta rimay",
    translate_header: "Simikuna",
    evidence: "Sacha pampa yachaymanta cheqaq qillqay",
    solutions: "Wasipi allichaykuna sacha kawsaypaq",
    quiz: "Yachay t'uqpana tapuykuna",
    chat_with_cata: "Catawan parlay",
    my_forest: "Kusi Sacha virtualniy",
    library: "Hatun Kusi Liwru wasi"
  },
  ay: {
    title: "Cata - Alaxpach Kamani",
    adventure_register: "Kusisiña Uru Qillqaña",
    prepare_backpack: "Guardiana ch'uspa allichaña sullanakampataki",
    subtitle: "Cata-mpi khuska Piruwa sullanakana k'umiñataki yatiqaña wasiru purima.",
    name_label: "¿Kunjamasa sutima?",
    age_label: "¿Qawqha maranitasa?",
    email_label: "Contactu correo qillqaña",
    info_format_label: "¿Kunjamasa yatiqaña tantachaña munta?",
    format_short: "Jisk'a qillqa (Yatiña jank'aki)",
    format_general: "Yatiqaña jach'a Yatichawi (Uch'usa ch'uqpawi sach'a pampataki)",
    how_explore: "¿Kunjamasa yatichawi munta?",
    estudiantil: "Yatiqañiri (Jaqi tata-mamar sacha yatiyawi churaña)",
    familiar: "Ayllu Purapi (Khuska tantachawi aruskipaña, kimsani gratis)",
    joven_activista: "Wayna Markachiri / Jach'a Yatiqañiri (Jisk'a jiskt'awinakampi)",
    preferred_time: "Yatiyawi pachana munawi",
    study_plan_days: "Yachaña phaxsi (Akllay compromisoma urunakana)",
    spirit_guide: "Ajllay k'umiña ajayuma (Avatar)",
    ecosystem_base: "Ajllay sullanaka suyu mirayañataki",
    start_adventure: "K'umiña Pata Sarawi",
    footer_accept: "Qillqasispa, pacha mama k'umiñataki arust'atawa.",
    tutor_permission: "Tata-mama ari sullanaka",
    tutor_subtitle: "Jisk'a pusi tunka marata jisk'achaspaqa, tata-mama arust'aña munayku.",
    next_goal: "Qatiña Jach'a Lulaña",
    species: "Kawsawinaka",
    missions: "Misiones-naka",
    alert_detected: "¡GEOBOSQUES PACHANA YATIYAWI RIKUTIWA!",
    act: "Lulaña",
    warning_title: "Jach'a Llakisiña",
    donate_action: "Yanapt'asiña",
    play_audio: "Yatiqaña ist'aña",
    stop_audio: "Amukiña",
    rate_normal: "Jank'a ist'aña",
    rate_slow: "K'achata ist'aña",
    translate_header: "Arunaka",
    evidence: "Sach'a yachayna cheqaq qillqata",
    solutions: "Utana Lulaña kawsawipataki",
    quiz: "Yatiqaña k'umiña jiskt'awinaka",
    chat_with_cata: "Cata-mpi aruskipaña",
    my_forest: "Arami Sullanaka Virtual",
    library: "Yatiyawi Liwru wasi"
  }
};
