import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Screen, Language, UserRegistration, LearningModule, GeobosqueAlert, DonationProject, ChatMessage, Region } from "./types";
import { TOTEM_ANIMALS, GEOBOSQUE_ALERTS, LEARNING_MODULES, DONATION_PROJECTS, TRANSLATIONS } from "./data";
import { Header } from "./components/Header";
import { FooterNav } from "./components/FooterNav";
import { VintagePaywall, FamilyLimitModal, GerminationQuiz, PushNotificationToast } from "./components/Modals";
import {
  Sparkles, Heart, AlertTriangle, Play, Square, Volume2, ShieldCheck,
  Calendar, Clock, Award, Compass, Camera, Globe, Info, Search, BookOpen,
  Send, Plus, Flame, CheckCircle, ExternalLink, Leaf, Trees, Eye, RefreshCw
} from "lucide-react";

export interface SeedStoreItem {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  type: "flora" | "fauna";
  rarity: "comun" | "raro";
  costPoints: number;
  costDonation?: number; // USD
  vulnerableStatus?: string;
  icon: string;
  region: Region;
  threatName?: string;
  threatDesc?: string;
  protectActionLabel?: string;
  protectActionCost?: number;
  protectSuccessMsg?: string;
}

export const SEED_STORE_ITEMS: SeedStoreItem[] = [
  {
    id: "queñua_seed",
    name: "Semilla de Queñual",
    scientificName: "Polylepis rugulosa",
    description: "Árbol nativo de altura que regula el ciclo del agua andina y previene la erosión.",
    type: "flora",
    rarity: "comun",
    costPoints: 100,
    icon: "🌲",
    region: "Sierra",
    threatName: "Tala ilegal para leña",
    threatDesc: "Pobladores locales talan bosques de Polylepis debido a la falta de combustibles limpios.",
    protectActionLabel: "Distribuir Cocinas Solares",
    protectActionCost: 60,
    protectSuccessMsg: "¡Excelente! Has dotado de cocinas solares a la comunidad, reduciendo la presión sobre el queñual."
  },
  {
    id: "algarrobo_seed",
    name: "Semilla de Algarrobo",
    scientificName: "Prosopis pallida",
    description: "Árbol de raíces profundas que sobrevive en desiertos costeros y fija el nitrógeno.",
    type: "flora",
    rarity: "comun",
    costPoints: 150,
    icon: "🌳",
    region: "Costa",
    threatName: "Tala ilegal para carbón",
    threatDesc: "Los algarrobos son talados clandestinamente para abastecer a pollerías urbanas.",
    protectActionLabel: "Organizar Guardia Forestal",
    protectActionCost: 80,
    protectSuccessMsg: "¡Espléndido! Las rondas comunales impidieron el ingreso de madereros ilegales al bosque de algarrobos."
  },
  {
    id: "helecho_seed",
    name: "Helecho de Neblina",
    scientificName: "Cyathea caracasana",
    description: "Helecho gigante prehistórico que actúa como esponja captando neblina andina.",
    type: "flora",
    rarity: "comun",
    costPoints: 180,
    icon: "🌿",
    region: "Sierra",
    threatName: "Sequía extrema por cambio climático",
    threatDesc: "La elevación de las temperaturas reduce las horas de neblina que hidratan este helecho.",
    protectActionLabel: "Instalar Atrapanieblas",
    protectActionCost: 90,
    protectSuccessMsg: "¡Brillante! Las mallas atrapanieblas captan humedad y gotean agua limpia a las raíces del helecho."
  },
  {
    id: "llama_seed",
    name: "Llama de la Puna",
    scientificName: "Lama glama",
    description: "Camélido domesticado que abona el suelo andino sin erosionar con sus pezuñas suaves.",
    type: "fauna",
    rarity: "comun",
    costPoints: 200,
    icon: "🦙",
    region: "Sierra",
    threatName: "Ataque de perros asilvestrados",
    threatDesc: "Canes ferales abandonados cazan en jauría en las punas altoandinas, estresando y matando crías.",
    protectActionLabel: "Construir Cercos Seguros",
    protectActionCost: 100,
    protectSuccessMsg: "¡Genial! Los corrales reforzados disuaden a los depredadores y mantienen a salvo a tu rebaño."
  },
  {
    id: "ceiba_seed",
    name: "Semilla de Lupuna (Ceiba)",
    scientificName: "Ceiba pentandra",
    description: "Árbol gigante sagrado de la Amazonía que alberga cientos de especies en su copa.",
    type: "flora",
    rarity: "comun",
    costPoints: 120,
    icon: "🌳",
    region: "Selva",
    threatName: "Tala para triplay comercial",
    threatDesc: "Las colosales lupunas son taladas por su madera blanda de bajo costo para paneles.",
    protectActionLabel: "Declarar Árbol Patrimonial",
    protectActionCost: 70,
    protectSuccessMsg: "¡Perfecto! Al declararlo árbol monumental, se prohíbe legalmente su tala y se fomenta su cuidado."
  },
  {
    id: "parihuana_seed",
    name: "Parihuana de los Andes",
    scientificName: "Phoenicoparrus andinus",
    description: "Ave elegante de plumaje blanco y rosado que inspiró la bandera del Perú en los humedales costeros.",
    type: "fauna",
    rarity: "comun",
    costPoints: 160,
    icon: "🦩",
    region: "Costa",
    threatName: "Desechos plásticos en humedales",
    threatDesc: "La basura urbana asfixia las lagunas costeras donde estas aves filtran sus alimentos.",
    protectActionLabel: "Campaña de Limpieza Escolar",
    protectActionCost: 65,
    protectSuccessMsg: "¡Extraordinario! Retiraste botellas y bolsas plásticas de la orilla, restaurando la zona de alimentación."
  },
  {
    id: "bear_totem",
    name: "Oso de Anteojos",
    scientificName: "Tremarctos ornatus",
    description: "Único oso de Sudamérica, dispersor vital de semillas en los bosques de neblina.",
    type: "fauna",
    rarity: "raro",
    costPoints: 400,
    costDonation: 10,
    vulnerableStatus: "Vulnerable (Lista Roja UICN)",
    icon: "🐻",
    region: "Sierra",
    threatName: "Pérdida de hábitat por agricultura",
    threatDesc: "La expansión del cultivo de café y ganadería fragmenta el corredor natural del oso.",
    protectActionLabel: "Crear Servidumbre de Paso",
    protectActionCost: 150,
    protectSuccessMsg: "¡Estupendo! Firmaste convenios agrícolas que respetan y reforestan las rutas de tránsito del oso."
  },
  {
    id: "frog_totem",
    name: "Rana del Titicaca",
    scientificName: "Telmatobius culeus",
    description: "Anfibio gigante de respiración cutánea que vive en las profundidades del lago sagrado.",
    type: "fauna",
    rarity: "raro",
    costPoints: 500,
    costDonation: 15,
    vulnerableStatus: "En Peligro Crítico (Lista Roja UICN)",
    icon: "🐸",
    region: "Sierra",
    threatName: "Contaminación por aguas cloacales",
    threatDesc: "La descarga directa de contaminantes reduce drásticamente el oxígeno del lago.",
    protectActionLabel: "Instalar Filtros de Totora",
    protectActionCost: 180,
    protectSuccessMsg: "¡Espectacular! La totora plantada actúa como filtro natural absorbiendo toxinas y oxigenando el agua."
  },
  {
    id: "dolphin_totem",
    name: "Delfín Rosado",
    scientificName: "Inia geoffrensis",
    description: "Delfín místico de los ríos amazónicos, centinela de la salud de las aguas inundables.",
    type: "fauna",
    rarity: "raro",
    costPoints: 600,
    costDonation: 15,
    vulnerableStatus: "En Peligro (Lista Roja UICN)",
    icon: "🐬",
    region: "Selva",
    threatName: "Envenenamiento por Mercurio",
    threatDesc: "La minería aurífera fluvial vierte mercurio que contamina los peces que consumen los bufeos.",
    protectActionLabel: "Monitorear con Guardaparques",
    protectActionCost: 200,
    protectSuccessMsg: "¡Maravilloso! El patrullaje constante con hidrófonos de la Marina neutralizó la draga ilegal cercana."
  },
  {
    id: "colibri_legendary",
    name: "Colibrí Maravilloso",
    scientificName: "Loddigesia mirabilis",
    description: "Ave única y endémica de plumas espectaculares del valle de Utcubamba.",
    type: "fauna",
    rarity: "raro",
    costPoints: 700,
    costDonation: 20,
    vulnerableStatus: "En Peligro (Lista Roja UICN)",
    icon: "🐦",
    region: "Selva",
    threatName: "Quema de matorrales nativos",
    threatDesc: "Se incendian laderas para abrir pastizales, eliminando las flores liliáceas de las que liba néctar.",
    protectActionLabel: "Sembrar Flores Huella",
    protectActionCost: 220,
    protectSuccessMsg: "¡Excepcional! Plantaste pasajes de flores nectaríferas conectando los parches de bosque sobrevivientes."
  },
  {
    id: "orquidea_rare",
    name: "Orquídea de San Isidro",
    scientificName: "Masdevallia veitchiana",
    description: "Orquídea endémica de colores encendidos amenazada por la pérdida de hábitat.",
    type: "flora",
    rarity: "raro",
    costPoints: 350,
    costDonation: 5,
    vulnerableStatus: "Vulnerable (Lista Roja UICN)",
    icon: "🌸",
    region: "Sierra",
    threatName: "Extracción furtiva ornamental",
    threatDesc: "Cazadores de plantas arrancan ejemplares silvestres de los acantilados para el mercado negro.",
    protectActionLabel: "Construir Invernadero Social",
    protectActionCost: 130,
    protectSuccessMsg: "¡Logrado! El vivero comunitario produce orquídeas in-vitro, eliminando el incentivo del saqueo ilegal."
  },
  {
    id: "puya_rare",
    name: "Puya Raimondi",
    scientificName: "Puya raimondii",
    description: "Planta majestuosa de la puna alta que florece una sola vez en su vida centenaria.",
    type: "flora",
    rarity: "raro",
    costPoints: 450,
    costDonation: 10,
    vulnerableStatus: "En Peligro (Lista Roja UICN)",
    icon: "🌵",
    region: "Sierra",
    threatName: "Incendios por ganaderos locales",
    threatDesc: "Los pastores queman puyas maduras por el temor infundado de que las espinas capturen la lana de ovejas.",
    protectActionLabel: "Taller Comunitario Ancestral",
    protectActionCost: 160,
    protectSuccessMsg: "¡Sensacional! Enseñaste a los pastores que las puyas sirven de cobijo de agua y no representan peligro."
  },
  {
    id: "cantuta_rare",
    name: "Flor de Cantuta",
    scientificName: "Cantua buxifolia",
    description: "Flor sagrada de los incas, cuyas campanas multicolores engalanan las terrazas interandinas.",
    type: "flora",
    rarity: "raro",
    costPoints: 320,
    costDonation: 5,
    vulnerableStatus: "Amenazada",
    icon: "🌺",
    region: "Sierra",
    threatName: "Invasión de retama exótica",
    threatDesc: "La retama invasora introducida desplaza a los arbustos nativos de Cantuta compitiendo por luz.",
    protectActionLabel: "Deshierbe Cooperativo",
    protectActionCost: 110,
    protectSuccessMsg: "¡Soberbio! Familias locales erradicaron la retama y resembraron plántulas de Cantuta nativa."
  },
  {
    id: "jaguar_totem",
    name: "Otorongo (Jaguar)",
    scientificName: "Panthera onca",
    description: "El felino más grande de las Américas, regulador indiscutible de las cuencas del Manu.",
    type: "fauna",
    rarity: "raro",
    costPoints: 650,
    costDonation: 18,
    vulnerableStatus: "Casi Amenazado (Lista Roja UICN)",
    icon: "🐆",
    region: "Selva",
    threatName: "Caza de represalia ganadera",
    threatDesc: "Colonos cazan jaguares como represalia por presuntos ataques a sus rebaños de vacunos.",
    protectActionLabel: "Instalar Luces Flashing Solares",
    protectActionCost: 210,
    protectSuccessMsg: "¡Increíble! Las luces solares simulan patrullas nocturnas y ahuyentan al jaguar sin dañarlo."
  },
  {
    id: "vicuna_totem",
    name: "Vicuña Silvestre",
    scientificName: "Vicugna vicugna",
    description: "Camélido silvestre de la puna alta peruana que posee la fibra más fina y cotizada del planeta.",
    type: "fauna",
    rarity: "raro",
    costPoints: 550,
    costDonation: 12,
    vulnerableStatus: "Protegida",
    icon: "🦌",
    region: "Sierra",
    threatName: "Caza furtiva armada",
    threatDesc: "Redes mafiosas ingresan con armas largas para esquilar y asesinar vicuñas en reservas altoandinas.",
    protectActionLabel: "Subvencionar el Chaccu Ancestral",
    protectActionCost: 190,
    protectSuccessMsg: "¡Memorable! Apoyaste la festividad del Chaccu: captura y esquila viva y comunitaria para erradicar furtivos."
  },
  {
    id: "pinguino_rare",
    name: "Pingüino de Humboldt",
    scientificName: "Spheniscus humboldti",
    description: "Especie que anida en las costas áridas bañadas por la corriente de Humboldt rica en anchovetas.",
    type: "fauna",
    rarity: "raro",
    costPoints: 480,
    costDonation: 10,
    vulnerableStatus: "Vulnerable (Lista Roja UICN)",
    icon: "🐧",
    region: "Costa",
    threatName: "Falta de alimento por sobrepesca",
    threatDesc: "La pesca industrial de anchoveta despoja a los pingüinos del alimento clave para sus crías.",
    protectActionLabel: "Refugios Artificiales Protegidos",
    protectActionCost: 140,
    protectSuccessMsg: "¡Grandioso! Construiste nidos artificiales sombreados seguros contra depredadores terrestres."
  }
];

export default function App() {
  // Screen and state declarations
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Registro_Aventura);
  const [lang, setLang] = useState<Language>("es");
  const [points, setPoints] = useState<number>(1250);
  const [activeRegion, setActiveRegion] = useState<Region>("Sierra");

  // User details
  const [user, setUser] = useState<UserRegistration>({
    name: "Sebastián",
    age: 11,
    email: "sebastian@colegio.edu.pe",
    studyType: "familiar",
    preferredTime: ["Tarde"],
    moduleIntensity: 2,
    totemAnimal: "bear",
    baseEcosystem: "Sierra",
    infoFormat: "general_educativo",
    tutorName: "Mariela Quispe",
    tutorEmail: "mariela@correo.pe",
    tutorApproved: true,
    studyPlanDays: ["Lunes", "Miércoles", "Viernes"],
    studyPlanTime: "16:00",
  });

  // Modules, chat, alerts and elements state
  const [modules, setModules] = useState<LearningModule[]>(LEARNING_MODULES);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "cata",
      text: "¡Hola, valiente Guardián! Soy Cata, tu espíritu guía de los bosques peruanos. Estoy aquí para acompañarte en esta gran aventura por defender nuestra biodiversidad frente a la deforestación. ¿De qué ecosistema te gustaría hablar hoy?",
      timestamp: new Date(),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [familyMembers, setFamilyMembers] = useState<string[]>([
    "Sebastián (Tú)",
    "Papá Jaime",
    "Mamá Mariela",
  ]);
  const [forestElements, setForestElements] = useState<string[]>([
    "queñua_seed",
    "algarrobo_seed",
    "bear_totem",
  ]);

  // Accessibility screen reader state
  const [accessibilityMode, setAccessibilityMode] = useState(false);
  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Modals visibility state
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [paywallYear, setPaywallYear] = useState(2021);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [isFamilyPaymentDone, setIsFamilyPaymentDone] = useState(false);
  const [newFamilyName, setNewFamilyName] = useState("");
  const [newFamilyRole, setNewFamilyRole] = useState("Papá");
  const [newFamilyAge, setNewFamilyAge] = useState("");
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizRegion, setQuizRegion] = useState<Region>("Sierra");

  // Push notifications
  const [showPushToast, setShowPushToast] = useState(false);
  const [pushMessage, setPushMessage] = useState("");
  const [notificationPermission, setNotificationPermission] = useState<string>(() => {
    try {
      return localStorage.getItem("geobosques_notif_pref") || "default";
    } catch {
      return "default";
    }
  });

  // Active Ecological Threats state
  const [activeThreats, setActiveThreats] = useState<string[]>(["queñua_seed"]);

  // Handler to request notification permission (with premium iframe-safe fallback)
  const handleRequestPermission = async () => {
    if (!("Notification" in window)) {
      setNotificationPermission("denied_unsupported");
      setSeedStoreToastMsg("Tu navegador no soporta notificaciones de escritorio.");
      setSeedStoreToastType("info");
      setShowSeedStoreToast(true);
      return;
    }

    try {
      const perm = await Notification.requestPermission();
      setNotificationPermission(perm);
      try {
        localStorage.setItem("geobosques_notif_pref", perm);
      } catch {}

      if (perm === "granted") {
        setSeedStoreToastMsg("¡Permiso Concedido! Recibirás alertas ecológicas en tiempo real.");
        setSeedStoreToastType("success");
        setShowSeedStoreToast(true);
        new Notification("Geobosques Guardián", {
          body: "¡Gracias por activar las notificaciones! Cata te mantendrá al tanto.",
          icon: "https://images.unsplash.com/photo-1544391682-1a524399b152?auto=format&fit=crop&q=80&w=200"
        });
      } else {
        setSeedStoreToastMsg("Notificaciones denegadas o bloqueadas por el navegador.");
        setSeedStoreToastType("info");
        setShowSeedStoreToast(true);
      }
    } catch (error) {
      // Feature policy or iframe restriction fallback
      setNotificationPermission("granted_in_app");
      try {
        localStorage.setItem("geobosques_notif_pref", "granted_in_app");
      } catch {}
      setSeedStoreToastMsg("Activado: Notificaciones integradas (ideal para el visor seguro).");
      setSeedStoreToastType("success");
      setShowSeedStoreToast(true);
    }
  };

  // Simulates a random threat on an unlocked species in the ecosystem
  const triggerRandomThreat = () => {
    // Only target species already unlocked in the virtual ecosystem
    const unthreatenedUnlocked = forestElements.filter(
      (id) => id.includes("_seed") || id.includes("_totem") || id.includes("_rare")
    ).filter((id) => !activeThreats.includes(id));

    if (unthreatenedUnlocked.length === 0) {
      setSeedStoreToastMsg("¡Todas tus especies en el bosque están bajo máxima protección y cuidado!");
      setSeedStoreToastType("info");
      setShowSeedStoreToast(true);
      return;
    }

    const randomId = unthreatenedUnlocked[Math.floor(Math.random() * unthreatenedUnlocked.length)];
    const item = SEED_STORE_ITEMS.find((it) => it.id === randomId);
    if (!item) return;

    setActiveThreats((prev) => [...prev, randomId]);

    const alertText = `⚠️ ¡ALERTA! El espécimen de ${item.name} está bajo peligro por: ${item.threatName || "factores climáticos"}.`;
    
    // In-app Push Message toast
    setPushMessage(alertText);
    setShowPushToast(true);

    // Play accessiblity speech if enabled
    if (accessibilityMode) {
      handleAccessibilitySpeak(alertText);
    }

    // Native browser push notification if granted
    if (notificationPermission === "granted" && "Notification" in window) {
      try {
        new Notification("Alerta Ecológica Urgente ⚠️", {
          body: alertText,
          icon: "https://images.unsplash.com/photo-1544391682-1a524399b152?auto=format&fit=crop&q=80&w=200"
        });
      } catch (e) {
        console.warn("Iframe blocked native push execution: ", e);
      }
    }
  };

  // Handle protection action and resolve threat
  const handleProtectSpecies = (itemId: string) => {
    const item = SEED_STORE_ITEMS.find((it) => it.id === itemId);
    if (!item) return;

    const cost = item.protectActionCost || 50;
    if (points < cost) {
      setSeedStoreToastMsg(`Puntos insuficientes. Necesitas ${cost} Pts para realizar la acción protectora.`);
      setSeedStoreToastType("error");
      setShowSeedStoreToast(true);
      return;
    }

    setPoints((prev) => prev - cost);
    setActiveThreats((prev) => prev.filter((id) => id !== itemId));

    setSeedStoreToastMsg(item.protectSuccessMsg || `¡Has protegido con éxito el hábitat del ${item.name}!`);
    setSeedStoreToastType("success");
    setShowSeedStoreToast(true);

    // Bonus points rewarded back for conservation efforts
    setPoints((prev) => prev + 20);
  };

  // Search filter inside library
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");

  // Tienda de Semillas state variables
  const [seedStoreFilter, setSeedStoreFilter] = useState<"todos" | "comun" | "raro">("todos");
  const [seedStoreTypeFilter, setSeedStoreTypeFilter] = useState<"todos" | "flora" | "fauna">("todos");
  const [buyingItemWithDonation, setBuyingItemWithDonation] = useState<SeedStoreItem | null>(null);
  const [showSeedStoreToast, setShowSeedStoreToast] = useState(false);
  const [seedStoreToastMsg, setSeedStoreToastMsg] = useState("");
  const [seedStoreToastType, setSeedStoreToastType] = useState<"success" | "error" | "info">("success");

  const handleBuyWithPoints = (item: SeedStoreItem) => {
    if (forestElements.includes(item.id)) {
      setSeedStoreToastMsg(`¡Ya tienes este elemento (${item.name}) en tu ecosistema!`);
      setSeedStoreToastType("info");
      setShowSeedStoreToast(true);
      return;
    }

    if (points < item.costPoints) {
      setSeedStoreToastMsg(`Puntos insuficientes. Te faltan ${item.costPoints - points} puntos. Sigue respondiendo trivias y completando misiones.`);
      setSeedStoreToastType("error");
      setShowSeedStoreToast(true);
      return;
    }

    setPoints((prev) => prev - item.costPoints);
    setForestElements((prev) => [...prev, item.id]);
    setSeedStoreToastMsg(`¡Éxito! Sembraste ${item.icon} ${item.name} en tu ecosistema.`);
    setSeedStoreToastType("success");
    setShowSeedStoreToast(true);
  };

  const handleBuyWithDonation = (item: SeedStoreItem) => {
    if (forestElements.includes(item.id)) {
      setSeedStoreToastMsg(`¡Ya tienes este elemento (${item.name}) en tu ecosistema!`);
      setSeedStoreToastType("info");
      setShowSeedStoreToast(true);
      return;
    }

    setBuyingItemWithDonation(item);
  };

  const confirmDonationPurchase = (item: SeedStoreItem) => {
    setPoints((prev) => prev + 200);
    setForestElements((prev) => [...prev, item.id]);
    setBuyingItemWithDonation(null);
    setSeedStoreToastMsg(`¡Aporte registrado! Recibiste +200 Pts de recompensa y desbloqueaste a ${item.icon} ${item.name}.`);
    setSeedStoreToastType("success");
    setShowSeedStoreToast(true);
  };

  // Camera stream ref for debate recording
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [isRecordingDebate, setIsRecordingDebate] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS["es"];

  // Dark mode detector
  const isDarkMode = [
    Screen.Mi_Ecosistema_Modo_Oscuro,
    Screen.Mis_Modulos_Modo_Oscuro,
    Screen.Chat_Ayuda_Modo_Oscuro,
    Screen.Mapa_Peru_Modo_Oscuro,
    Screen.Registro_Modo_Oscuro,
    Screen.Donaciones_Modo_Oscuro,
    Screen.Biblioteca_Modo_Oscuro,
  ].includes(currentScreen);

  // Sync active region with user's selection on registration
  useEffect(() => {
    setActiveRegion(user.baseEcosystem);
  }, [user.baseEcosystem]);

  // Periodic push notification simulation (every 40 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setPushMessage(t.push_alert || "¡Cata te recuerda completar tus misiones diarias para salvar el queñual!");
      setShowPushToast(true);
    }, 45000);
    return () => clearInterval(timer);
  }, [lang]);

  // Text to Speech logic
  const speakText = (textToRead: string, overrideRate?: number) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleanText = textToRead.replace(/<[^>]*>/g, ""); // Strip HTML tags
      const utterance = new SpeechSynthesisUtterance(cleanText);

      // Match language configuration
      let voiceLang = "es-ES";
      if (lang === "en") voiceLang = "en-US";
      
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang.startsWith(voiceLang)) || voices[0];
      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = overrideRate || audioRate;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Screen-reader click utility for visual impairment
  const handleAccessibilitySpeak = (elementText: string) => {
    if (accessibilityMode) {
      speakText(elementText);
    }
  };

  // Handle webcam stream for debates
  const toggleCamera = async () => {
    if (cameraActive) {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
      setCameraStream(null);
      setCameraActive(false);
      setIsRecordingDebate(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setCameraStream(stream);
        setCameraActive(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn("Camera blocked or unavailable, using simulation mode", err);
        setCameraActive(true); // Fallback to simulated room
      }
    }
  };

  const handleStartRecordDebate = () => {
    setIsRecordingDebate(true);
    setTimeout(() => {
      setIsRecordingDebate(false);
      setPoints(prev => prev + 100);
      setForestElements(prev => [...prev, "debate_cup"]);
      alert("¡Debate familiar registrado con éxito! Tu bosque obtuvo la copa del debate colaborativo (+100 Pts).");
    }, 5000);
  };

  // Handle chat submission with Cata
  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: chatInput,
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, userMsg]);
    const prompt = chatInput;
    setChatInput("");

    // Simulate Cata response with intelligent education tips
    setTimeout(() => {
      let reply = "";
      const lower = prompt.toLowerCase();
      if (lower.includes("geobosques") || lower.includes("alerta")) {
        reply = "¡Geobosques es el sistema oficial satelital del Ministerio del Ambiente (MINAM)! Monitorea en tiempo real la deforestación de la Amazonía peruana. Cuando hay pérdidas, envía alertas rojas a los guardabosques para detener las talas ilegales.";
      } else if (lower.includes("queñua") || lower.includes("sierra")) {
        reply = "Los queñuales son árboles sagrados andinos. Su corteza parece de papel rojizo y actúa capturando la neblina para producir agua. Lamentablemente, se talan mucho para leña. ¡Por eso sembramos queñuas virtuales!";
      } else if (lower.includes("algarrobo") || lower.includes("costa")) {
        reply = "El algarrobo es el rey del desierto norteño. Tiene raíces de hasta 60 metros que toman agua profunda para nutrir la costa norte. Al comprar pollo a la brasa, debemos exigir que no usen carbón de algarrobo ilegal.";
      } else if (lower.includes("donacion") || lower.includes("pagar")) {
        reply = "Las donaciones van directo a ONGs peruanas acreditadas como ECOAN o Conservamos por Naturaleza para sembrar árboles de verdad en Cusco, Madre de Dios y Piura. ¡Subir tu boleta te otorga animales místicos raros!";
      } else {
        reply = "¡Qué gran pregunta de guardián ambiental! Recuerda que cada pequeña acción cuenta. Cuidar el agua, no desperdiciar papel y propagar las lecciones de Cata son las llaves para que nuestro Perú siga siendo un paraíso verde.";
      }

      setChatMessages(prev => [
        ...prev,
        {
          id: `cata-${Date.now()}`,
          sender: "cata",
          text: reply,
          timestamp: new Date(),
        },
      ]);
    }, 1000);
  };

  // Switch screen handler supporting seamless light/dark pairings
  const changeScreen = (target: Screen) => {
    setCurrentScreen(target);
    stopSpeaking();
  };

  // Custom visual components representing our 14 screens
  return (
    <div
      id="app-root-container"
      className={`min-h-screen flex flex-col font-body transition-colors duration-300 ${
        isDarkMode ? "bg-[#0b0c05] text-[#e6e3d0]" : "bg-[#fdfae7] text-[#1c1c11]"
      }`}
    >
      {/* 1. APP HEADER */}
      <Header
        currentScreen={currentScreen}
        onScreenChange={changeScreen}
        lang={lang}
        setLang={setLang}
        points={points}
      />

      {/* 2. DYNAMIC MAIN CANVAS WITH MOTIONS */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1 flex flex-col"
          >
            {/* SCREEN 1: Registro de Aventura (Light Mode) */}
            {currentScreen === Screen.Registro_Aventura && (
              <div id="screen-register-light" className="max-w-xl mx-auto w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-primary/20 shadow-xl">
                <div className="text-center mb-6">
                  <span className="text-4xl animate-float block mb-2">🎒</span>
                  <h1 className="font-display font-extrabold text-2xl text-primary">
                    {t.adventure_register}
                  </h1>
                  <p className="text-xs text-gray-500 mt-1">{t.subtitle}</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    changeScreen(Screen.Mapa_Peru_Cata);
                  }}
                  className="space-y-4"
                >
                  {/* Name field */}
                  <div>
                    <label className="block font-display font-bold text-xs mb-1 text-primary">
                      {t.name_label}
                    </label>
                    <input
                      type="text"
                      required
                      value={user.name}
                      onChange={(e) => setUser({ ...user, name: e.target.value })}
                      className="w-full p-3 bg-gray-50 border border-outline-variant rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Escribe tu nombre"
                    />
                  </div>

                  {/* Age validator with parent/tutor authorization block */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-primary">
                        {t.age_label}
                      </label>
                      <input
                        type="number"
                        required
                        min="5"
                        max="99"
                        value={user.age}
                        onChange={(e) => setUser({ ...user, age: parseInt(e.target.value) || 10 })}
                        className="w-full p-3 bg-gray-50 border border-outline-variant rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-primary">
                        {t.email_label}
                      </label>
                      <input
                        type="email"
                        required
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        className="w-full p-3 bg-gray-50 border border-outline-variant rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="ejemplo@correo.com"
                      />
                    </div>
                  </div>

                  {user.age < 14 && (
                    <div className="p-4 bg-orange-50 border-2 border-dashed border-orange-200 rounded-2xl space-y-3">
                      <div className="flex gap-2">
                        <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0" />
                        <div>
                          <h4 className="font-display font-bold text-xs text-orange-800">
                            {t.tutor_permission}
                          </h4>
                          <p className="font-body text-[10px] text-orange-700">
                            {t.tutor_subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder={t.tutor_name}
                          value={user.tutorName}
                          onChange={(e) => setUser({ ...user, tutorName: e.target.value })}
                          className="p-2.5 bg-white border border-orange-200 rounded-xl text-xs"
                        />
                        <input
                          type="email"
                          required
                          placeholder={t.tutor_email}
                          value={user.tutorEmail}
                          onChange={(e) => setUser({ ...user, tutorEmail: e.target.value })}
                          className="p-2.5 bg-white border border-orange-200 rounded-xl text-xs"
                        />
                      </div>

                      <label className="flex items-center gap-2 text-[10px] text-orange-800 font-bold cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={user.tutorApproved}
                          onChange={(e) => setUser({ ...user, tutorApproved: e.target.checked })}
                          className="rounded text-orange-600"
                        />
                        <span>{t.tutor_check}</span>
                      </label>
                    </div>
                  )}

                  {/* Learning Customization goal */}
                  <div>
                    <label className="block font-display font-bold text-xs mb-1.5 text-primary">
                      {t.how_explore}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(["estudiantil", "familiar", "joven_activista"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setUser({ ...user, studyType: type })}
                          className={`p-3 rounded-2xl border-2 text-left transition-all text-xs font-semibold block cursor-pointer ${
                            user.studyType === type
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-gray-200 hover:border-gray-300 bg-white"
                          }`}
                        >
                          <span className="capitalize block font-bold text-[13px] mb-0.5">
                            {type === "joven_activista" ? "Activista" : type}
                          </span>
                          <span className="text-[9px] text-gray-500 font-medium block leading-snug">
                            {t[type]}
                          </span>
                        </button>
                      ))}
                    </div>

                    {user.studyType === "familiar" && (
                      <div className="mt-3 p-4 bg-emerald-50/60 border-2 border-dashed border-emerald-200 rounded-2xl space-y-4">
                        <div>
                          <h4 className="font-display font-bold text-xs text-emerald-800 flex items-center gap-1.5">
                            👨‍👩‍👧‍👦 Integrantes de la Familia Registrados
                          </h4>
                          <p className="font-body text-[10px] text-emerald-700">
                            El plan familiar incluye hasta 3 integrantes gratis. Cada integrante adicional tiene un costo de $5 USD.
                          </p>
                        </div>

                        {/* Existing list */}
                        <div className="space-y-1.5 max-h-[150px] overflow-y-auto pr-1">
                          {familyMembers.map((member, idx) => {
                            const isSelf = idx === 0;
                            return (
                              <div key={idx} className="flex items-center justify-between p-2.5 bg-white border border-emerald-100 rounded-xl text-xs font-semibold text-gray-700">
                                <span className="flex items-center gap-1.5">
                                  <span>👤</span>
                                  <span>{member}</span>
                                  {idx >= 3 && (
                                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                                      Adicional (+$5)
                                    </span>
                                  )}
                                </span>
                                {!isSelf && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setFamilyMembers(prev => prev.filter((_, i) => i !== idx));
                                    }}
                                    className="text-red-500 hover:text-red-700 text-[10px] font-extrabold cursor-pointer px-1.5 py-0.5 rounded hover:bg-red-50"
                                  >
                                    Eliminar
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Form to add a new member */}
                        <div className="bg-white p-3 border border-emerald-100 rounded-xl space-y-3">
                          <span className="text-[10px] font-bold text-emerald-800 uppercase block">Agregar Nuevo Integrante</span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              placeholder="Nombre (ej. Juan)"
                              value={newFamilyName}
                              onChange={(e) => setNewFamilyName(e.target.value)}
                              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                            />
                            <select
                              value={newFamilyRole}
                              onChange={(e) => setNewFamilyRole(e.target.value)}
                              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                            >
                              <option value="Papá">Papá</option>
                              <option value="Mamá">Mamá</option>
                              <option value="Hermano">Hermano/a</option>
                              <option value="Hijo">Hijo/a</option>
                              <option value="Abuelo">Abuelo/a</option>
                              <option value="Tío">Tío/a</option>
                              <option value="Primo">Primo/a</option>
                              <option value="Otro">Otro</option>
                            </select>
                            <input
                              type="number"
                              placeholder="Edad"
                              min="1"
                              max="99"
                              value={newFamilyAge}
                              onChange={(e) => setNewFamilyAge(e.target.value)}
                              className="p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const name = newFamilyName.trim();
                              const role = newFamilyRole || "Familiar";
                              const age = newFamilyAge.trim();

                              if (!name) {
                                alert("Por favor ingresa un nombre.");
                                return;
                              }

                              const formattedStr = `${role} ${name}${age ? ` (${age} años)` : ""}`;
                              setFamilyMembers(prev => [...prev, formattedStr]);
                              setNewFamilyName("");
                              setNewFamilyAge("");
                            }}
                            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-display text-[10px] font-bold transition-all cursor-pointer"
                          >
                            + Registrar en la Lista
                          </button>
                        </div>

                        {/* Charge simulation if > 3 */}
                        {familyMembers.length > 3 && (
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-2.5">
                            <div className="flex items-center gap-1.5 text-blue-800">
                              <ShieldCheck className="w-4 h-4" />
                              <h5 className="font-display font-extrabold text-xs">Simulador de Pago Familiar</h5>
                            </div>
                            <div className="text-[10px] text-blue-700 leading-relaxed space-y-1">
                              <div className="flex justify-between">
                                <span>Integrantes gratuitos:</span>
                                <span className="font-semibold">3</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Integrantes adicionales:</span>
                                <span className="font-semibold">{familyMembers.length - 3}</span>
                              </div>
                              <div className="flex justify-between text-xs font-bold border-t border-blue-200/50 pt-1 text-blue-950">
                                <span>Total a Pagar:</span>
                                <span>${(familyMembers.length - 3) * 5}.00 USD</span>
                              </div>
                            </div>

                            {/* Payment input simulation */}
                            {isFamilyPaymentDone ? (
                              <div className="p-2 bg-green-100 border border-green-200 rounded-lg text-green-800 text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5">
                                <span>✅ Pago de ${(familyMembers.length - 3) * 5}.00 USD aprobado</span>
                              </div>
                            ) : (
                              <div className="space-y-2 pt-1 border-t border-blue-100">
                                <div className="grid grid-cols-2 gap-2">
                                  <input
                                    type="text"
                                    placeholder="Nº de Tarjeta (Ficticia)"
                                    maxLength={19}
                                    defaultValue="4556 7812 9011 2345"
                                    className="p-1.5 bg-white border border-blue-200 rounded text-[10px]"
                                  />
                                  <input
                                    type="text"
                                    placeholder="Titular"
                                    defaultValue={user.name + " Familiar"}
                                    className="p-1.5 bg-white border border-blue-200 rounded text-[10px]"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsFamilyPaymentDone(true);
                                    alert(`¡Pago simulado de $${(familyMembers.length - 3) * 5}.00 USD procesado con éxito! Se han habilitado las plazas adicionales.`);
                                  }}
                                  className="w-full py-1.5 bg-[#006399] hover:bg-[#00517d] text-white rounded font-display text-[9.5px] font-black transition-colors"
                                >
                                  💳 Realizar Pago de ${(familyMembers.length - 3) * 5}.00 USD
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Spirit guide choice */}
                  <div>
                    <label className="block font-display font-bold text-xs mb-1.5 text-primary">
                      {t.spirit_guide}
                    </label>
                    <div className="flex gap-2.5 overflow-x-auto py-1">
                      {TOTEM_ANIMALS.slice(0, 3).map((animal) => (
                        <button
                          key={animal.id}
                          type="button"
                          onClick={() => setUser({ ...user, totemAnimal: animal.id })}
                          className={`flex-none w-24 p-2 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                            user.totemAnimal === animal.id
                              ? "border-primary bg-primary/10"
                              : "border-gray-100 bg-white hover:border-gray-200"
                          }`}
                        >
                          <img
                            src={animal.image}
                            alt={animal.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full mx-auto object-cover border border-gray-100"
                          />
                          <span className="text-[10px] font-bold block mt-1 truncate">
                            {animal.name}
                          </span>
                          <span className="text-[7px] text-red-600 font-extrabold block">
                            {animal.vulnerableStatus.split(" ")[0]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Study parameters */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-primary">
                        {t.ecosystem_base}
                      </label>
                      <select
                        value={user.baseEcosystem}
                        onChange={(e) => setUser({ ...user, baseEcosystem: e.target.value as Region })}
                        className="w-full p-3 bg-gray-50 border border-outline-variant rounded-2xl text-sm"
                      >
                        <option value="Costa">Costa (Bosques Secos)</option>
                        <option value="Sierra">Sierra (Queñuales Andinos)</option>
                        <option value="Selva">Selva (Amazonía Viva)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-primary">
                        {t.info_format_label}
                      </label>
                      <select
                        value={user.infoFormat}
                        onChange={(e) => setUser({ ...user, infoFormat: e.target.value as any })}
                        className="w-full p-3 bg-gray-50 border border-outline-variant rounded-2xl text-sm"
                      >
                        <option value="resumida">{t.format_short}</option>
                        <option value="general_educativo">{t.format_general}</option>
                      </select>
                    </div>
                  </div>

                  {/* Days of commitment plan */}
                  <div>
                    <label className="block font-display font-bold text-xs mb-1 text-primary">
                      {t.study_plan_days}
                    </label>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((day) => {
                        const active = user.studyPlanDays.includes(day);
                        return (
                          <button
                            key={day}
                            type="button"
                            onClick={() => {
                              const nextDays = active
                                ? user.studyPlanDays.filter((d) => d !== day)
                                : [...user.studyPlanDays, day];
                              setUser({ ...user, studyPlanDays: nextDays });
                            }}
                            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                              active ? "bg-primary text-white" : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Register submit button */}
                  <button
                    type="submit"
                    disabled={familyMembers.length > 3 && !isFamilyPaymentDone}
                    className={`w-full py-3.5 font-display font-bold text-sm rounded-full shadow-lg transition-all active:scale-98 cursor-pointer text-center ${
                      familyMembers.length > 3 && !isFamilyPaymentDone
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-primary text-white hover:bg-primary-container"
                    }`}
                  >
                    {familyMembers.length > 3 && !isFamilyPaymentDone
                      ? "Completa el pago familiar para iniciar 🔒"
                      : `${t.start_adventure} 🚀`}
                  </button>
                </form>

                <p className="text-[10px] text-gray-400 text-center mt-4">
                  {t.footer_accept}
                </p>
              </div>
            )}

            {/* SCREEN 12: Registro - Modo Oscuro */}
            {currentScreen === Screen.Registro_Modo_Oscuro && (
              <div id="screen-register-dark" className="max-w-xl mx-auto w-full bg-[#1c1c11] text-white rounded-3xl p-6 sm:p-8 border-2 border-yellow-500/20 shadow-2xl">
                <div className="text-center mb-6">
                  <span className="text-4xl animate-float block mb-2">🪐</span>
                  <h1 className="font-display font-extrabold text-2xl text-yellow-500">
                    {t.adventure_register} (Modo Noche)
                  </h1>
                  <p className="text-xs text-gray-400 mt-1">{t.subtitle}</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    changeScreen(Screen.Mapa_Peru_Modo_Oscuro);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block font-display font-bold text-xs mb-1 text-yellow-500">
                      {t.name_label}
                    </label>
                    <input
                      type="text"
                      required
                      value={user.name}
                      onChange={(e) => setUser({ ...user, name: e.target.value })}
                      className="w-full p-3 bg-black/40 border border-white/20 rounded-2xl text-sm text-white focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-yellow-500">
                        {t.age_label}
                      </label>
                      <input
                        type="number"
                        required
                        value={user.age}
                        onChange={(e) => setUser({ ...user, age: parseInt(e.target.value) || 10 })}
                        className="w-full p-3 bg-black/40 border border-white/20 rounded-2xl text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-display font-bold text-xs mb-1 text-yellow-500">
                        {t.email_label}
                      </label>
                      <input
                        type="email"
                        required
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        className="w-full p-3 bg-black/40 border border-white/20 rounded-2xl text-sm"
                      />
                    </div>
                  </div>

                  {/* Learning Customization goal (Dark Mode) */}
                  <div>
                    <label className="block font-display font-bold text-xs mb-1.5 text-yellow-500">
                      {t.how_explore}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(["estudiantil", "familiar", "joven_activista"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setUser({ ...user, studyType: type })}
                          className={`p-3 rounded-2xl border-2 text-left transition-all text-xs font-semibold block cursor-pointer ${
                            user.studyType === type
                              ? "border-yellow-500 bg-yellow-500/10 text-yellow-400"
                              : "border-white/10 hover:border-white/20 bg-black/20"
                          }`}
                        >
                          <span className="capitalize block font-bold text-[13px] mb-0.5">
                            {type === "joven_activista" ? "Activista" : type}
                          </span>
                          <span className="text-[9px] text-gray-400 font-medium block leading-snug">
                            {t[type]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {user.studyType === "familiar" && (
                    <div className="mt-3 p-4 bg-yellow-950/20 border-2 border-dashed border-yellow-500/30 rounded-2xl space-y-4">
                      <div>
                        <h4 className="font-display font-bold text-xs text-yellow-400 flex items-center gap-1.5">
                          👨‍👩‍👧‍👦 Integrantes de la Familia Registrados (Noche)
                        </h4>
                        <p className="font-body text-[10px] text-gray-400">
                          El plan familiar incluye hasta 3 integrantes gratis. Cada integrante adicional tiene un costo de $5 USD.
                        </p>
                      </div>

                      {/* Existing list */}
                      <div className="space-y-1.5 max-h-[150px] overflow-y-auto pr-1">
                        {familyMembers.map((member, idx) => {
                          const isSelf = idx === 0;
                          return (
                            <div key={idx} className="flex items-center justify-between p-2.5 bg-black/40 border border-white/5 rounded-xl text-xs font-semibold text-gray-300">
                              <span className="flex items-center gap-1.5">
                                <span>👤</span>
                                <span>{member}</span>
                                {idx >= 3 && (
                                  <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                                    Adicional (+$5)
                                  </span>
                                )}
                              </span>
                              {!isSelf && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFamilyMembers(prev => prev.filter((_, i) => i !== idx));
                                  }}
                                  className="text-red-400 hover:text-red-300 text-[10px] font-extrabold cursor-pointer px-1.5 py-0.5 rounded hover:bg-white/5"
                                >
                                  Eliminar
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Form to add a new member */}
                      <div className="bg-black/30 p-3 border border-white/10 rounded-xl space-y-3">
                        <span className="text-[10px] font-bold text-yellow-500 uppercase block">Agregar Nuevo Integrante</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="Nombre (ej. Juan)"
                            value={newFamilyName}
                            onChange={(e) => setNewFamilyName(e.target.value)}
                            className="p-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-gray-500"
                          />
                          <select
                            value={newFamilyRole}
                            onChange={(e) => setNewFamilyRole(e.target.value)}
                            className="p-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white"
                          >
                            <option value="Papá">Papá</option>
                            <option value="Mamá">Mamá</option>
                            <option value="Hermano">Hermano/a</option>
                            <option value="Hijo">Hijo/a</option>
                            <option value="Abuelo">Abuelo/a</option>
                            <option value="Tío">Tío/a</option>
                            <option value="Primo">Primo/a</option>
                            <option value="Otro">Otro</option>
                          </select>
                          <input
                            type="number"
                            placeholder="Edad"
                            min="1"
                            max="99"
                            value={newFamilyAge}
                            onChange={(e) => setNewFamilyAge(e.target.value)}
                            className="p-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-gray-500"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const name = newFamilyName.trim();
                            const role = newFamilyRole || "Familiar";
                            const age = newFamilyAge.trim();

                            if (!name) {
                              alert("Por favor ingresa un nombre.");
                              return;
                            }

                            const formattedStr = `${role} ${name}${age ? ` (${age} años)` : ""}`;
                            setFamilyMembers(prev => [...prev, formattedStr]);
                            setNewFamilyName("");
                            setNewFamilyAge("");
                          }}
                          className="w-full py-1.5 bg-yellow-500 hover:bg-yellow-400 text-black rounded-lg font-display text-[10px] font-bold transition-all cursor-pointer"
                        >
                          + Registrar en la Lista
                        </button>
                      </div>

                      {/* Charge simulation if > 3 */}
                      {familyMembers.length > 3 && (
                        <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl space-y-2.5 text-white">
                          <div className="flex items-center gap-1.5 text-yellow-400">
                            <ShieldCheck className="w-4 h-4" />
                            <h5 className="font-display font-extrabold text-xs">Simulador de Pago Familiar</h5>
                          </div>
                          <div className="text-[10px] text-gray-300 leading-relaxed space-y-1">
                            <div className="flex justify-between">
                              <span>Integrantes gratuitos:</span>
                              <span className="font-semibold text-white">3</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Integrantes adicionales:</span>
                              <span className="font-semibold text-white">{familyMembers.length - 3}</span>
                            </div>
                            <div className="flex justify-between text-xs font-bold border-t border-white/10 pt-1 text-yellow-400">
                              <span>Total a Pagar:</span>
                              <span>${(familyMembers.length - 3) * 5}.00 USD</span>
                            </div>
                          </div>

                          {/* Payment input simulation */}
                          {isFamilyPaymentDone ? (
                            <div className="p-2 bg-green-950/40 border border-green-500/30 rounded-lg text-green-400 text-[10.5px] font-bold text-center flex items-center justify-center gap-1.5">
                              <span>✅ Pago de ${(familyMembers.length - 3) * 5}.00 USD aprobado</span>
                            </div>
                          ) : (
                            <div className="space-y-2 pt-1 border-t border-white/10">
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  placeholder="Nº de Tarjeta (Ficticia)"
                                  maxLength={19}
                                  defaultValue="4556 7812 9011 2345"
                                  className="p-1.5 bg-black/40 border border-white/10 rounded text-[10px] text-white"
                                />
                                <input
                                  type="text"
                                  placeholder="Titular"
                                  defaultValue={user.name + " Familiar"}
                                  className="p-1.5 bg-black/40 border border-white/10 rounded text-[10px] text-white"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsFamilyPaymentDone(true);
                                  alert(`¡Pago simulado de $${(familyMembers.length - 3) * 5}.00 USD procesado con éxito! Se han habilitado las plazas adicionales.`);
                                }}
                                className="w-full py-1.5 bg-yellow-500 hover:bg-yellow-400 text-black rounded font-display text-[9.5px] font-black transition-colors cursor-pointer"
                              >
                                💳 Realizar Pago de ${(familyMembers.length - 3) * 5}.00 USD
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={familyMembers.length > 3 && !isFamilyPaymentDone}
                    className={`w-full py-3.5 font-display font-bold text-sm rounded-full shadow-lg transition-all cursor-pointer text-center ${
                      familyMembers.length > 3 && !isFamilyPaymentDone
                        ? "bg-white/10 text-gray-500 cursor-not-allowed"
                        : "bg-yellow-500 text-black hover:bg-yellow-400"
                    }`}
                  >
                    {familyMembers.length > 3 && !isFamilyPaymentDone
                      ? "Completa el pago familiar para iniciar 🔒"
                      : `${t.start_adventure} 🌌`}
                  </button>
                </form>
              </div>
            )}

            {/* SCREEN 3: Mapa del Perú - Cata (Light Mode) */}
            {currentScreen === Screen.Mapa_Peru_Cata && (
              <div id="screen-map-light" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {/* Left pane: Topographical Interactive Map */}
                <div className="md:col-span-2 bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg flex flex-col justify-between relative overflow-hidden">
                  <div>
                    <h2 className="font-display font-extrabold text-lg text-primary flex items-center gap-2">
                      <Compass className="w-5 h-5 text-tertiary" />
                      Explorador de Ecosistemas del Perú
                    </h2>
                    <p className="font-body text-xs text-gray-500">
                      Haz clic en los círculos parpadeantes de Geobosques para curar las regiones.
                    </p>
                  </div>

                  {/* Stylized vector map canvas representational model */}
                  <div className="my-6 relative bg-gradient-to-b from-[#e0f2fe] to-[#f0fdf4] h-72 rounded-2xl border border-gray-100 flex items-center justify-center">
                    {/* Simplified Andean Map shape illustration */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="w-32 h-60 bg-[#a8e7c5]/55 border-4 border-[#2d6a4f] rounded-full rotate-12 flex flex-col justify-between p-4 shadow-inner">
                      <span className="text-[10px] text-[#2d6a4f] font-bold text-center">COSTA</span>
                      <span className="text-[10px] text-[#004972] font-bold text-center">SIERRA</span>
                      <span className="text-[10px] text-[#773400] font-bold text-center">SELVA</span>
                    </div>

                    {/* Active dynamic real-time sirens of Geobosques alerts */}
                    <button
                      onClick={() => {
                        setActiveRegion("Costa");
                        changeScreen(Screen.Mis_Modulos_Aprendizaje);
                      }}
                      className="absolute top-1/4 left-1/3 w-8 h-8 rounded-full bg-red-500/30 flex items-center justify-center animate-ping cursor-pointer"
                    >
                      <span className="w-3 h-3 rounded-full bg-red-600 block"></span>
                    </button>
                    <span className="absolute top-[28%] left-[24%] bg-white border border-red-200 text-red-600 font-display text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow">
                      ALERTA COSTA
                    </span>

                    <button
                      onClick={() => {
                        setActiveRegion("Sierra");
                        changeScreen(Screen.Mis_Modulos_Aprendizaje);
                      }}
                      className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center animate-ping cursor-pointer"
                    >
                      <span className="w-3 h-3 rounded-full bg-orange-600 block"></span>
                    </button>
                    <span className="absolute top-[54%] left-[44%] bg-white border border-orange-200 text-orange-600 font-display text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow">
                      ALERTA SIERRA
                    </span>

                    <button
                      onClick={() => {
                        setActiveRegion("Selva");
                        changeScreen(Screen.Mis_Modulos_Aprendizaje);
                      }}
                      className="absolute bottom-1/4 right-1/3 w-10 h-10 rounded-full bg-red-500/40 flex items-center justify-center animate-ping cursor-pointer"
                    >
                      <span className="w-4 h-4 rounded-full bg-red-600 block"></span>
                    </button>
                    <span className="absolute bottom-[28%] right-[22%] bg-white border border-red-200 text-red-600 font-display text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow">
                      ALERTA SELVA
                    </span>
                  </div>

                  {/* Mandatory SPEC Trigger: Waves button to open Aprendizaje */}
                  <div className="flex justify-between items-center bg-primary/5 p-3 rounded-2xl border border-primary/20">
                    <span className="font-body text-xs text-gray-600 font-medium">
                      Estudia los módulos para mitigar estas alertas comunitarias:
                    </span>
                    <button
                      onClick={() => changeScreen(Screen.Mis_Modulos_Aprendizaje)}
                      className="pressable-btn flex items-center gap-2 bg-primary hover:bg-[#2d6a4f] text-white px-5 py-2.5 rounded-full font-display font-bold text-xs cursor-pointer shadow-md"
                    >
                      <span>waves</span>
                      <span>Módulos de Aprendizaje</span>
                    </button>
                  </div>
                </div>

                {/* Right pane: Goals and Geobosques active sirens */}
                <div className="space-y-4">
                  {/* Next goal */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow">
                    <span className="text-[10px] text-tertiary font-bold tracking-widest block uppercase">
                      {t.next_goal}
                    </span>
                    <h3 className="font-display font-extrabold text-base text-primary mt-1">
                      🌱 Germinar tu primer Algarrobo
                    </h3>
                    <p className="font-body text-xs text-gray-600 mt-1">
                      Completa el cuestionario del módulo Costa para ver crecer tu plántula en el invernadero virtual.
                    </p>
                  </div>

                  {/* Geobosques real-time sirens pane */}
                  <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse block"></span>
                      <h4 className="font-display font-black text-xs text-red-800 tracking-wider">
                        SISTEMA GEOBOSQUES EN VIVO
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {GEOBOSQUE_ALERTS.map((alert) => (
                        <div key={alert.id} className="bg-white rounded-xl p-3 border border-red-100 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-gray-800">{alert.department} ({alert.region})</p>
                            <p className="text-[10px] text-red-600 font-bold">{alert.lossAreaHectares} Hectáreas perdidas</p>
                            <p className="text-[9px] text-gray-400 font-medium">{alert.coordinates}</p>
                          </div>
                          <button
                            onClick={() => {
                              setActiveRegion(alert.region);
                              changeScreen(Screen.Mis_Modulos_Aprendizaje);
                            }}
                            className="px-2.5 py-1 bg-red-600 text-white rounded-full font-display text-[10px] font-extrabold hover:bg-red-700 transition-colors"
                          >
                            Intervenir
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Daily curiosities / active missions */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow text-xs space-y-2.5">
                    <h4 className="font-display font-bold text-primary flex items-center gap-1">
                      <Flame className="w-4 h-4 text-orange-500 animate-bounce" />
                      Misiones del Guardián ({user.name})
                    </h4>
                    <div className="space-y-1.5 text-gray-600 font-medium">
                      <p className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                        <span>Verificar correo {user.email} con Gmail</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full border border-gray-300 block"></span>
                        <span>Oír lección sobre Queñuales andinos</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full border border-gray-300 block"></span>
                        <span>Resolver test Costa para germinar</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 11: Mapa del Perú - Modo Oscuro */}
            {currentScreen === Screen.Mapa_Peru_Modo_Oscuro && (
              <div id="screen-map-dark" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 text-white">
                <div className="md:col-span-2 bg-[#1c1c11] rounded-3xl p-5 border-2 border-white/10 shadow-2xl flex flex-col justify-between relative overflow-hidden">
                  <div>
                    <h2 className="font-display font-extrabold text-lg text-yellow-500 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-yellow-400" />
                      Explorador Nocturno (Geobosques en Sombra)
                    </h2>
                    <p className="font-body text-xs text-gray-300">
                      Vigilancia orbital nocturna en busca de talas no autorizadas.
                    </p>
                  </div>

                  {/* Dark Map Representation */}
                  <div className="my-6 relative bg-gradient-to-b from-[#090d16] to-[#041208] h-72 rounded-2xl border border-white/5 flex items-center justify-center">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="w-32 h-60 bg-yellow-500/10 border-4 border-yellow-500 rounded-full rotate-12 flex flex-col justify-between p-4 shadow-inner">
                      <span className="text-[10px] text-yellow-400 font-bold text-center">COSTA</span>
                      <span className="text-[10px] text-yellow-300 font-bold text-center">SIERRA</span>
                      <span className="text-[10px] text-yellow-500 font-bold text-center">SELVA</span>
                    </div>

                    <button
                      onClick={() => {
                        setActiveRegion("Sierra");
                        changeScreen(Screen.Mis_Modulos_Modo_Oscuro);
                      }}
                      className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-red-500/40 flex items-center justify-center animate-ping"
                    >
                      <span className="w-3 h-3 rounded-full bg-red-500 block"></span>
                    </button>
                  </div>

                  {/* Waves triggers Mis Módulos - Modo Oscuro */}
                  <div className="flex justify-between items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                    <span className="font-body text-xs text-gray-300">
                      Sistemas orbitales listos:
                    </span>
                    <button
                      onClick={() => changeScreen(Screen.Mis_Modulos_Modo_Oscuro)}
                      className="pressable-btn-dark flex items-center gap-2 bg-yellow-500 text-black px-5 py-2.5 rounded-full font-display font-bold text-xs cursor-pointer shadow-md"
                    >
                      <span>waves</span>
                      <span>Ingresar a Módulos Nocturnos</span>
                    </button>
                  </div>
                </div>

                {/* Right side alerts on dark mode */}
                <div className="bg-[#14140c] border border-white/10 rounded-3xl p-5">
                  <h4 className="font-display font-bold text-yellow-500 text-xs tracking-wider uppercase mb-3">
                    MONITOREO DE SATÉLITES RADAR
                  </h4>
                  <p className="font-body text-xs text-gray-400 leading-relaxed">
                    Los satélites de radar atraviesan las nubes de la selva alta incluso de noche, detectando perturbaciones mecánicas de aserraderos ilegales de inmediato.
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-black/40 border border-yellow-500/20 text-[10px] text-yellow-400">
                    📡 Satélite SAOCOM-1A enlazado correctamente.
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 2: Mis Módulos de Aprendizaje (Light Mode) */}
            {currentScreen === Screen.Mis_Modulos_Aprendizaje && (
              <div id="screen-modules-light" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {/* Left panel: Active Modules list */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-primary">
                      Tus Módulos de Aprendizaje
                    </h3>
                    <p className="font-body text-xs text-gray-500">
                      Personalizado para tu región base: <strong className="text-primary">{user.baseEcosystem}</strong>
                    </p>
                  </div>

                  {/* Fast Region filter switches */}
                  <div className="flex gap-1.5 bg-gray-50 p-1 rounded-full border border-[#bfc9c1]/30">
                    {["Costa", "Sierra", "Selva"].map((r) => (
                      <button
                        key={r}
                        onClick={() => {
                          setActiveRegion(r as Region);
                          handleAccessibilitySpeak(`Cambiando a módulos de la región ${r}`);
                        }}
                        className={`flex-1 py-1 px-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          activeRegion === r ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-100"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {modules
                      .filter((m) => m.region === activeRegion)
                      .map((mod) => (
                        <div
                          key={mod.id}
                          className={`p-4 rounded-2xl border-2 transition-all relative ${
                            mod.unlocked
                              ? "border-primary/20 bg-white shadow-sm"
                              : "border-gray-100 bg-gray-50 opacity-60"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[9px] font-extrabold bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase">
                                Año {mod.publishedYear}
                              </span>
                              <h4 className="font-display font-bold text-xs text-[#1c1c11] mt-1">
                                {mod.title}
                              </h4>
                            </div>
                            {mod.completed && (
                              <span className="text-[10px] text-green-600 font-bold flex items-center gap-0.5">
                                ✓ Germinado
                              </span>
                            )}
                          </div>

                          <p className="font-body text-[11px] text-gray-500 mt-2 line-clamp-2">
                            {mod.generalDescription}
                          </p>

                          {mod.unlocked && (
                            <button
                              onClick={() => {
                                if (mod.isVintageInfo) {
                                  setPaywallYear(mod.publishedYear);
                                  setShowPaywall(true);
                                } else {
                                  // Set active module as selected in details view below
                                  handleAccessibilitySpeak(`Leyendo ${mod.title}`);
                                }
                              }}
                              className="w-full mt-3 py-1.5 bg-primary/10 hover:bg-primary text-primary hover:text-white font-display font-bold text-[10px] rounded-full transition-colors cursor-pointer"
                            >
                              Estudiar Módulo
                            </button>
                          )}
                        </div>
                      ))}
                  </div>
                </div>

                {/* Middle/Right: Detailed learning core */}
                <div className="md:col-span-2 bg-white rounded-3xl p-6 border-2 border-[#bfc9c1]/60 shadow-lg space-y-6">
                  {/* Active selected Module View */}
                  {(() => {
                    const activeMod = modules.find((m) => m.region === activeRegion && m.unlocked) || modules[0];
                    return (
                      <div className="space-y-5">
                        {/* Title with Accessibility Read tool */}
                        <div className="flex justify-between items-start border-b border-[#bfc9c1]/30 pb-4">
                          <div>
                            <span className="text-[10px] font-extrabold text-tertiary tracking-widest uppercase">
                              CATA LECCIONES INTERACTIVAS
                            </span>
                            <h2 className="font-display font-extrabold text-xl text-primary mt-1">
                              {activeMod.title}
                            </h2>
                          </div>

                          {/* TEXT TO SPEECH & ACCESSIBILITY READ CONTROLS */}
                          <div className="bg-[#fdfae7] border border-[#bfc9c1] rounded-2xl p-2.5 flex items-center gap-2">
                            <span className="font-display text-[10px] font-bold text-[#707973] flex items-center gap-1">
                              <Volume2 className="w-3.5 h-3.5 text-primary" />
                              Audio-Lección:
                            </span>

                            <button
                              onClick={() => speakText(`${activeMod.title}. ${activeMod.generalDescription}. ${activeMod.deforestation5Years}`)}
                              className="p-1.5 bg-primary text-white rounded-full hover:bg-primary-container transition-transform active:scale-90"
                              title={t.play_audio}
                            >
                              <Play className="w-3 h-3" />
                            </button>

                            <button
                              onClick={() => speakText(`${activeMod.title}. ${activeMod.generalDescription}. ${activeMod.deforestation5Years}`, 0.65)}
                              className="px-2 py-1 bg-tertiary text-white rounded-full font-display text-[8px] font-bold"
                              title={t.rate_slow}
                            >
                              Lento
                            </button>

                            <button
                              onClick={stopSpeaking}
                              className="p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-transform active:scale-90"
                              title={t.stop_audio}
                            >
                              <Square className="w-3 h-3" />
                            </button>

                            <label className="flex items-center gap-1 border-l border-gray-300 pl-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={accessibilityMode}
                                onChange={(e) => setAccessibilityMode(e.target.checked)}
                                className="w-3.5 h-3.5 text-primary rounded"
                              />
                              <span className="font-display text-[8px] font-black text-gray-700 flex items-center gap-0.5">
                                <Eye className="w-3 h-3" />
                                Lector
                              </span>
                            </label>
                          </div>
                        </div>

                        {/* General region description based on custom student profile */}
                        <div className="bg-[#fdfae7] p-4 rounded-2xl border border-primary/20 space-y-2">
                          <h4 className="font-display font-bold text-[#0f5238] text-xs flex items-center gap-1">
                            <Leaf className="w-4 h-4" />
                            Descripción del Ecosistema ({user.studyType === "joven_activista" ? "Activista" : "Colegio"})
                          </h4>
                          <p className="font-body text-xs text-gray-700 leading-relaxed">
                            {activeMod.generalDescription}
                          </p>

                          {user.studyType === "estudiantil" && (
                            <p className="text-[9px] text-[#006399] font-bold bg-[#e0f2fe] px-2.5 py-1 rounded-full inline-block">
                              ✓ Reporte de avance enviado automáticamente a tu tutor: {user.tutorEmail}
                            </p>
                          )}
                        </div>

                        {/* Deforestation in the last 5 years section */}
                        <div className="space-y-2">
                          <h4 className="font-display font-extrabold text-[#773400] text-xs uppercase tracking-wider">
                            Contexto de Deforestación Reciente (Últimos 5 Años)
                          </h4>
                          <p className="font-body text-xs text-gray-600 leading-relaxed">
                            {activeMod.deforestation5Years}
                          </p>
                          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-[10px] text-gray-500 font-mono">
                            📊 Fuente Oficial: {activeMod.evidenceSource} ({activeMod.publishedYear})
                          </div>
                        </div>

                        {/* Cause & Effect factors - NON-REPEATING SPECIFICATION REQUIREMENT */}
                        <div className="space-y-2">
                          <h4 className="font-display font-extrabold text-primary text-xs uppercase tracking-wider">
                            Factores Claves de Causa y Efecto
                          </h4>
                          <div className="space-y-2">
                            {activeMod.causeEffectFactors.map((factor, idx) => (
                              <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="bg-red-50/70 border border-red-100 rounded-xl p-3 text-xs">
                                  <strong className="text-red-800 font-display block text-[10px] uppercase">
                                    Causa de Deforestación:
                                  </strong>
                                  <p className="mt-0.5 text-gray-700">{factor.cause}</p>
                                </div>
                                <div className="bg-orange-50/70 border border-orange-100 rounded-xl p-3 text-xs">
                                  <strong className="text-orange-800 font-display block text-[10px] uppercase">
                                    Impacto Ecológico:
                                  </strong>
                                  <p className="mt-0.5 text-gray-700">{factor.effect}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Active programs & Involved Actors */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-[#f0fdf4] border border-green-100 rounded-2xl p-4 space-y-2">
                            <h5 className="font-display font-bold text-xs text-[#0f5238]">
                              Programas de Solución Activos
                            </h5>
                            {activeMod.activePrograms?.map((prog, idx) => (
                              <div key={idx} className="text-xs">
                                <span className="font-bold text-gray-800 block">{prog.name}</span>
                                <span className="text-[10px] text-gray-500 block italic">[{prog.type}] {prog.role}</span>
                              </div>
                            )) || <p className="text-[10px] text-gray-500">Programas de reforestación activa del MINAM.</p>}
                          </div>

                          <div className="bg-[#e0f2fe] border border-blue-100 rounded-2xl p-4 space-y-2">
                            <h5 className="font-display font-bold text-xs text-[#004972]">
                              Actores y sus Roles Civiles
                            </h5>
                            {activeMod.actorsRoles.map((actor, idx) => (
                              <div key={idx} className="text-xs">
                                <span className="font-bold text-gray-800 block">{actor.actor}</span>
                                <span className="text-[10px] text-gray-600 block">{actor.role}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Curious facts of ecosystems */}
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-2xl">
                          <h5 className="font-display font-bold text-yellow-800 text-xs flex items-center gap-1 mb-1">
                            <Sparkles className="w-4 h-4 text-yellow-600" />
                            ¿Sabías que? Datos Curiosos
                          </h5>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-gray-700">
                            {activeMod.curiousFacts.map((fact, idx) => (
                              <li key={idx}>{fact}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Family / Autonomous home solutions */}
                        <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                          <h5 className="font-display font-bold text-primary text-xs flex items-center gap-1 mb-1">
                            🏡 Solución Casera Autónoma
                          </h5>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-gray-700">
                            {activeMod.homeSolutions.map((sol, idx) => (
                              <li key={idx}>{sol}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Interactive Family Camera Debate validation (Meet & Camera feature) */}
                        {user.studyType === "familiar" && (
                          <div className="p-4 bg-orange-50 border-2 border-dashed border-orange-200 rounded-2xl space-y-3">
                            <h5 className="font-display font-extrabold text-orange-800 text-xs flex items-center gap-1">
                              <Camera className="w-4 h-4 text-orange-600" />
                              Registrar Debate Familiar Colaborativo (Google Meet / Cámara)
                            </h5>
                            <p className="font-body text-[11px] text-orange-700 leading-snug">
                              Para consolidar los aprendizajes familiares de hoy, reúnanse a debatir sobre las soluciones caseras y graben su acuerdo ambiental para ganar recompensas raras.
                            </p>

                            <div className="flex gap-2.5">
                              <button
                                onClick={toggleCamera}
                                className={`px-4 py-2 rounded-full font-display font-bold text-[10px] text-white flex items-center gap-1 cursor-pointer transition-colors ${
                                  cameraActive ? "bg-red-600 hover:bg-red-700" : "bg-orange-600 hover:bg-orange-700"
                                }`}
                              >
                                {cameraActive ? "Apagar Cámara" : "Activar Cámara de Debate"}
                              </button>

                              {cameraActive && (
                                <button
                                  onClick={handleStartRecordDebate}
                                  disabled={isRecordingDebate}
                                  className="px-4 py-2 bg-green-700 text-white rounded-full font-display font-bold text-[10px] hover:bg-green-800 transition-colors"
                                >
                                  {isRecordingDebate ? "Grabando..." : "Grabar 5s de Debate"}
                                </button>
                              )}
                            </div>

                            {cameraActive && (
                              <div className="relative aspect-video max-w-sm bg-black rounded-xl overflow-hidden mt-3 border border-orange-300">
                                {cameraStream ? (
                                  <video
                                    ref={(el) => {
                                      videoRef.current = el;
                                      if (el && cameraStream) el.srcObject = cameraStream;
                                    }}
                                    autoPlay
                                    playsInline
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex flex-col items-center justify-center text-center text-xs text-orange-400 p-4">
                                    <div className="animate-pulse text-2xl mb-1">🎥</div>
                                    <p>Simulador de Cámara Activado</p>
                                    <p className="text-[10px] text-gray-500 mt-1">
                                      {user.name} debatiendo con Papá y Mamá sobre el Algarrobo.
                                    </p>
                                  </div>
                                )}
                                {isRecordingDebate && (
                                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-600 text-white rounded font-bold text-[8px] animate-pulse">
                                    ● REC
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Germinate Quiz Button - Tu Bosque Crece */}
                        <div className="flex justify-end pt-2">
                          <button
                            onClick={() => {
                              setQuizRegion(activeRegion);
                              setShowQuizModal(true);
                            }}
                            className="pressable-btn px-6 py-3 bg-primary text-white font-display font-bold text-sm rounded-full shadow-lg hover:bg-primary-container transition-transform cursor-pointer"
                          >
                            ☘ Resolver Cuestionario y Germinar Planta
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* SCREEN 9: Mis Módulos - Modo Oscuro */}
            {currentScreen === Screen.Mis_Modulos_Modo_Oscuro && (
              <div id="screen-modules-dark" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 text-white">
                <div className="bg-[#1c1c11] rounded-3xl p-5 border-2 border-white/10 shadow-2xl">
                  <h3 className="font-display font-extrabold text-lg text-yellow-500 mb-4">
                    Módulos (Modo Noche)
                  </h3>
                  <p className="font-body text-xs text-gray-300 leading-relaxed mb-4">
                    La noche en los Andes y Amazonía revela patrones de deforestación por calor térmico.
                  </p>
                  <button
                    onClick={() => changeScreen(Screen.Mapa_Peru_Modo_Oscuro)}
                    className="w-full py-2 bg-yellow-500 text-black font-display font-bold text-xs rounded-full"
                  >
                    Volver al Mapa Nocturno
                  </button>
                </div>

                <div className="md:col-span-2 bg-[#14140c] rounded-3xl p-6 border-2 border-white/10 shadow-2xl text-center flex flex-col justify-center items-center py-20">
                  <span className="text-5xl animate-float block mb-4">🦇</span>
                  <h3 className="font-display font-black text-xl text-yellow-400">
                    Estudio de Ecosistemas Nocturnos
                  </h3>
                  <p className="font-body text-xs text-gray-300 max-w-md mx-auto mt-2 leading-relaxed">
                    Usa los controles de audio en el panel de día para oír las lecciones sobre los jaguares en Madre de Dios o los búhos andinos que viven en los queñuales.
                  </p>
                </div>
              </div>
            )}

            {/* SCREEN 4: Mi Ecosistema Virtual (Light Mode) */}
            {currentScreen === Screen.Mi_Ecosistema_Virtual && (
              <div id="screen-ecosystem-light" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {/* Left panel: Ecosistema stats & Element shop */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-primary flex items-center gap-1.5">
                      <Trees className="w-5 h-5 text-[#2d6a4f]" />
                      Mi Bosque Virtual
                    </h3>
                    <p className="font-body text-xs text-gray-500">
                      Mira cómo crece tu jardín botánico con tus respuestas correctas.
                    </p>
                  </div>

                  <div className="p-4 bg-[#f0fdf4] rounded-2xl border border-green-100 grid grid-cols-2 gap-3 text-center">
                    <div>
                      <span className="text-2xl block">🌲</span>
                      <span className="text-xs font-display font-extrabold text-[#0f5238] block mt-1">
                        {forestElements.filter((el) => el.includes("seed")).length} Plántulas
                      </span>
                    </div>
                    <div>
                      <span className="text-2xl block">🦊</span>
                      <span className="text-xs font-display font-extrabold text-[#0f5238] block mt-1">
                        {forestElements.filter((el) => el.includes("totem") || el.includes("rare")).length} Especies
                      </span>
                    </div>
                  </div>

                  {/* Tienda de Elementos Raros */}
                  <div className="bg-gradient-to-b from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4">
                    <h4 className="font-display font-extrabold text-xs text-[#773400] flex items-center gap-1">
                      👑 Invernadero de Elementos Raros
                    </h4>
                    <p className="font-body text-[10px] text-gray-600 mt-1 leading-snug">
                      Apoya la reforestación andina real y desbloquea semillas de orquídeas raras y avatares sagrados como el Colibrí Maravilloso.
                    </p>
                    <button
                      onClick={() => changeScreen(Screen.Tienda_Semillas)}
                      className="w-full mt-3 py-2 bg-tertiary text-white font-display font-bold text-xs rounded-full hover:bg-tertiary-container transition-colors shadow"
                    >
                      Ver Tienda de Semillas
                    </button>
                  </div>

                  {/* Permission manager for notifications */}
                  {notificationPermission !== "granted" && notificationPermission !== "granted_in_app" ? (
                    <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl space-y-2">
                      <h4 className="font-display font-extrabold text-xs text-primary flex items-center gap-1.5">
                        🔔 Notificaciones de Cata
                      </h4>
                      <p className="font-body text-[10px] text-gray-600 leading-normal">
                        ¿Quieres recibir alertas reales de deforestación y amenazas de Cata directamente en tu escritorio?
                      </p>
                      <button
                        onClick={handleRequestPermission}
                        className="w-full py-1.5 bg-primary text-white rounded-full font-display font-bold text-[10px] hover:bg-primary/95 transition-all shadow cursor-pointer"
                      >
                        Activar Alertas de Cata
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-between text-[10px] text-[#0f5238] font-bold">
                      <span className="flex items-center gap-1">🟢 Alertas Activas en Tiempo Real</span>
                      <button
                        onClick={() => {
                          setNotificationPermission("default");
                          try {
                            localStorage.setItem("geobosques_notif_pref", "default");
                          } catch {}
                        }}
                        className="text-xs text-gray-400 hover:text-red-500 font-extrabold cursor-pointer"
                        title="Desactivar notificaciones"
                      >
                        Desactivar
                      </button>
                    </div>
                  )}

                  {/* Dynamic threats and protection panel */}
                  <div className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl space-y-3">
                    <div className="flex gap-1.5 items-center justify-between">
                      <div className="flex gap-1.5 items-center">
                        <span className={`w-2 h-2 rounded-full bg-red-600 ${activeThreats.length > 0 ? "animate-pulse" : ""}`}></span>
                        <h5 className="font-display font-extrabold text-[10px] text-red-800 uppercase tracking-wider">
                          Alarmas Activas: {activeThreats.length}
                        </h5>
                      </div>
                      <button
                        onClick={triggerRandomThreat}
                        className="px-2 py-0.5 bg-white border border-red-300 text-red-700 hover:bg-red-100 rounded-md font-display font-extrabold text-[8px] transition-colors cursor-pointer"
                        title="Simular una nueva amenaza ecológica para comprobar la defensa forestal"
                      >
                        Simular Amenaza ⚠️
                      </button>
                    </div>

                    {activeThreats.length > 0 ? (
                      <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                        {activeThreats.map((threatId) => {
                          const item = SEED_STORE_ITEMS.find((it) => it.id === threatId);
                          if (!item) return null;
                          return (
                            <div key={threatId} className="p-2.5 bg-white border border-red-100 rounded-xl space-y-1.5 shadow-xs">
                              <div className="flex items-center gap-1.5 justify-between">
                                <span className="font-display font-bold text-[11px] text-gray-800 flex items-center gap-1">
                                  <span>{item.icon}</span> {item.name}
                                </span>
                                <span className="text-[7px] font-black text-red-700 bg-red-50 px-1.5 py-0.5 rounded-full uppercase">
                                  Bajo Amenaza
                                </span>
                              </div>
                              <p className="font-body text-[10px] text-gray-500 leading-normal">
                                <strong className="text-red-700 font-bold">{item.threatName}:</strong> {item.threatDesc}
                              </p>
                              <button
                                onClick={() => handleProtectSpecies(item.id)}
                                className="w-full py-1.5 bg-[#0f5238] hover:bg-[#1a5f43] text-white rounded-lg font-display font-bold text-[9px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                              >
                                <span>🛡️ {item.protectActionLabel}</span>
                                <span className="bg-white/20 px-1.5 py-0.5 rounded text-[8px] font-black">
                                  {item.protectActionCost || 50} Pts
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-2 space-y-1">
                        <span className="text-2xl block">🛡️✓</span>
                        <p className="font-body text-[10px] text-gray-600 leading-normal max-w-[200px] mx-auto">
                          ¡Tu bosque virtual está seguro! Todas las especies prosperan sin amenazas activas.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right grid: Visual Germination Landscape representation */}
                <div className="md:col-span-2 bg-[#fdfae7] rounded-3xl p-6 border-2 border-[#bfc9c1]/60 shadow-lg flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#0f5238_1px,transparent_1px)] [background-size:24px_24px] opacity-5"></div>

                  <div className="z-10">
                    <h4 className="font-display font-extrabold text-sm text-[#1c1c11] mb-4">
                      Terreno Comunal de Germinación: {user.baseEcosystem}
                    </h4>

                    {/* Interactive Grid representing germinated plants & animals */}
                    <div className="grid grid-cols-4 gap-3">
                      {Array.from({ length: 12 }).map((_, idx) => {
                        let elementIcon = "🕳️";
                        let elementName = "Suelo fértil";
                        let elementClass = "bg-orange-100/30 text-gray-400";
                        let isThreatened = false;

                        const elementId = forestElements[idx];
                        if (elementId) {
                          isThreatened = activeThreats.includes(elementId);
                          const storeItem = SEED_STORE_ITEMS.find(item => item.id === elementId);
                          if (storeItem) {
                            elementIcon = storeItem.icon;
                            elementName = storeItem.name;
                            if (isThreatened) {
                              elementClass = "bg-red-50 border-red-400 text-red-900 animate-pulse scale-105 shadow-md border-solid border-2 relative";
                            } else if (storeItem.rarity === "raro") {
                              elementClass = "bg-yellow-100 border-yellow-300 text-yellow-900 scale-105 animate-float shadow-md";
                            } else {
                              elementClass = "bg-green-50 border-green-200 text-green-800 scale-105 shadow-sm";
                            }
                          } else if (elementId === "debate_cup") {
                            elementIcon = "🏆";
                            elementName = "Copa del Debate";
                            elementClass = "bg-amber-100 border-amber-300 text-amber-800 animate-pulse";
                          } else if (elementId === "bear_totem") {
                            elementIcon = "🐻";
                            elementName = "Oso de Anteojos";
                            if (isThreatened) {
                              elementClass = "bg-red-50 border-red-400 text-red-900 animate-pulse scale-105 shadow-md border-solid border-2 relative";
                            } else {
                              elementClass = "bg-yellow-100 border-yellow-300 text-yellow-900 scale-105 animate-bounce shadow";
                            }
                          } else if (elementId === "colibri_legendary") {
                            elementIcon = "🐦";
                            elementName = "Colibrí Maravilloso";
                            if (isThreatened) {
                              elementClass = "bg-red-50 border-red-400 text-red-900 animate-pulse scale-105 shadow-md border-solid border-2 relative";
                            } else {
                              elementClass = "bg-purple-100 border-purple-300 text-purple-900 scale-110 animate-float shadow";
                            }
                          } else {
                            elementIcon = "✨";
                            elementName = elementId.replace("_", " ");
                            elementClass = "bg-indigo-50 border-indigo-200 text-indigo-900";
                          }
                        }

                        return (
                          <div
                            key={idx}
                            onClick={() => handleAccessibilitySpeak(isThreatened ? `¡Alerta! ${elementName} está bajo peligro ecológico. Realiza su acción protectora.` : `Elemento en terreno: ${elementName}`)}
                            className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer hover:scale-105 border-dashed relative ${elementClass}`}
                          >
                            {isThreatened && (
                              <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-[8px] w-4.5 h-4.5 flex items-center justify-center font-black animate-bounce z-10 shadow-lg">
                                ⚠️
                              </span>
                            )}
                            <span className="text-2xl">{elementIcon}</span>
                            <span className="text-[8px] font-bold block text-center mt-1 truncate w-full">
                              {elementName}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 p-3 bg-white rounded-2xl border border-[#bfc9c1]/40 flex items-center justify-between text-xs z-10">
                    <span className="font-body font-medium text-gray-600">
                      Sigue estudiando para germinar más vida andina costeña.
                    </span>
                    <button
                      onClick={() => changeScreen(Screen.Mapa_Peru_Cata)}
                      className="px-4 py-1.5 bg-primary text-white font-display font-bold text-[10px] rounded-full hover:bg-primary-container"
                    >
                      Volver al Mapa
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 8: Mi Ecosistema - Modo Oscuro */}
            {currentScreen === Screen.Mi_Ecosistema_Modo_Oscuro && (
              <div id="screen-ecosystem-dark" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 text-white">
                <div className="bg-[#121620] rounded-3xl p-5 border-2 border-white/10 shadow-2xl space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-yellow-500">
                      Ecosistema Virtual Nocturno
                    </h3>
                    <p className="font-body text-xs text-gray-400 leading-relaxed">
                      Tus plantas y especies duermen bajo las estrellas del Perú, emitiendo bioluminiscencia.
                    </p>
                  </div>

                  {/* Dark Mode Notification Manager */}
                  {notificationPermission !== "granted" && notificationPermission !== "granted_in_app" ? (
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl space-y-2">
                      <h4 className="font-display font-extrabold text-xs text-yellow-500 flex items-center gap-1.5">
                        🔔 Alertas de Cata (Noche)
                      </h4>
                      <p className="font-body text-[10px] text-gray-400 leading-normal">
                        Activa notificaciones para recibir avisos de peligro forestal directamente en tu escritorio.
                      </p>
                      <button
                        onClick={handleRequestPermission}
                        className="w-full py-1.5 bg-yellow-500 text-black rounded-full font-display font-bold text-[10px] hover:bg-yellow-400 transition-all shadow cursor-pointer"
                      >
                        Activar Alertas de Cata
                      </button>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-950/40 border border-green-500/30 rounded-2xl flex items-center justify-between text-[10px] text-green-400 font-bold">
                      <span className="flex items-center gap-1">🟢 Notificaciones Activas</span>
                      <button
                        onClick={() => {
                          setNotificationPermission("default");
                          try {
                            localStorage.setItem("geobosques_notif_pref", "default");
                          } catch {}
                        }}
                        className="text-xs text-gray-500 hover:text-red-400 font-extrabold cursor-pointer"
                      >
                        Desactivar
                      </button>
                    </div>
                  )}

                  {/* Dark Mode Threats & Mitigation Panel */}
                  <div className="p-4 bg-red-950/20 border-2 border-red-500/30 rounded-2xl space-y-3">
                    <div className="flex gap-1.5 items-center justify-between">
                      <div className="flex gap-1.5 items-center">
                        <span className={`w-2 h-2 rounded-full bg-red-500 ${activeThreats.length > 0 ? "animate-pulse" : ""}`}></span>
                        <h5 className="font-display font-extrabold text-[10px] text-red-400 uppercase tracking-wider">
                          Alarmas Activas: {activeThreats.length}
                        </h5>
                      </div>
                      <button
                        onClick={triggerRandomThreat}
                        className="px-2 py-0.5 bg-white/10 border border-white/20 text-white hover:bg-white/20 rounded-md font-display font-extrabold text-[8px] transition-colors cursor-pointer"
                      >
                        Simular Amenaza ⚠️
                      </button>
                    </div>

                    {activeThreats.length > 0 ? (
                      <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                        {activeThreats.map((threatId) => {
                          const item = SEED_STORE_ITEMS.find((it) => it.id === threatId);
                          if (!item) return null;
                          return (
                            <div key={threatId} className="p-2.5 bg-black/50 border border-red-500/30 rounded-xl space-y-1.5 shadow-lg">
                              <div className="flex items-center gap-1.5 justify-between">
                                <span className="font-display font-bold text-[11px] text-yellow-400 flex items-center gap-1">
                                  <span>{item.icon}</span> {item.name}
                                </span>
                                <span className="text-[7px] font-black text-red-400 bg-red-950/50 px-1.5 py-0.5 rounded-full uppercase">
                                  En Peligro
                                </span>
                              </div>
                              <p className="font-body text-[10px] text-gray-300 leading-normal">
                                <strong className="text-red-400 font-bold">{item.threatName}:</strong> {item.threatDesc}
                              </p>
                              <button
                                onClick={() => handleProtectSpecies(item.id)}
                                className="w-full py-1.5 bg-[#0f5238] hover:bg-[#1a5f43] text-white rounded-lg font-display font-bold text-[9px] flex items-center justify-center gap-1 transition-all cursor-pointer border border-green-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                              >
                                <span>🛡️ {item.protectActionLabel}</span>
                                <span className="bg-white/20 px-1.5 py-0.5 rounded text-[8px] font-black">
                                  {item.protectActionCost || 50} Pts
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-2 space-y-1">
                        <span className="text-2xl block text-yellow-500">🛡️✓</span>
                        <p className="font-body text-[10px] text-gray-400 leading-normal max-w-[200px] mx-auto">
                          ¡Tu bosque virtual está seguro! Todas las especies descansan en paz ecológica.
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => changeScreen(Screen.Mi_Ecosistema_Virtual)}
                    className="w-full py-2.5 bg-gradient-to-r from-yellow-500 to-amber-500 text-black font-display font-bold text-xs rounded-full cursor-pointer shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:brightness-110 transition-all"
                  >
                    Volver a Ecosistema de Día ☀️
                  </button>
                </div>

                <div className="md:col-span-2 bg-gradient-to-b from-[#090e1a] to-[#121c33] rounded-3xl p-6 border-2 border-white/10 shadow-2xl relative flex flex-col justify-between overflow-hidden min-h-[420px]">
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
                  <div className="absolute top-4 right-4 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20 text-[10px] text-yellow-400 font-bold animate-pulse z-10">
                    ✨ Constelación de la Llama activa
                  </div>

                  <div className="z-10 w-full">
                    <h4 className="font-display font-extrabold text-sm text-yellow-400 mb-4">
                      Terreno Comunal Nocturno: {user.baseEcosystem} (Bioluminiscente)
                    </h4>

                    {/* Interactive Bioluminescent Grid representing germinated plants & animals under starlight */}
                    <div className="grid grid-cols-4 gap-3">
                      {Array.from({ length: 12 }).map((_, idx) => {
                        let elementIcon = "🕳️";
                        let elementName = "Suelo fértil";
                        let elementClass = "bg-black/40 text-gray-600 border-white/5";
                        let isThreatened = false;

                        const elementId = forestElements[idx];
                        if (elementId) {
                          isThreatened = activeThreats.includes(elementId);
                          const storeItem = SEED_STORE_ITEMS.find(item => item.id === elementId);
                          if (storeItem) {
                            elementIcon = storeItem.icon;
                            elementName = storeItem.name;
                            if (isThreatened) {
                              elementClass = "bg-red-950/40 border-red-500/60 text-red-200 animate-pulse scale-105 shadow-[0_0_15px_rgba(239,68,68,0.4)] relative";
                            } else if (storeItem.rarity === "raro") {
                              elementClass = "bg-yellow-950/30 border-yellow-500/40 text-yellow-300 scale-105 animate-float shadow-[0_0_15px_rgba(234,179,8,0.3)]";
                            } else {
                              elementClass = "bg-emerald-950/30 border-emerald-500/40 text-emerald-300 scale-105 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
                            }
                          } else if (elementId === "debate_cup") {
                            elementIcon = "🏆";
                            elementName = "Copa del Debate";
                            elementClass = "bg-amber-950/30 border-amber-500/50 text-amber-300 animate-pulse";
                          } else if (elementId === "bear_totem") {
                            elementIcon = "🐻";
                            elementName = "Oso de Anteojos";
                            if (isThreatened) {
                              elementClass = "bg-red-950/40 border-red-500/60 text-red-200 animate-pulse scale-105 shadow-[0_0_15px_rgba(239,68,68,0.4)] relative";
                            } else {
                              elementClass = "bg-yellow-950/30 border-yellow-500/40 text-yellow-300 scale-105 animate-bounce shadow-[0_0_15px_rgba(234,179,8,0.2)]";
                            }
                          } else if (elementId === "colibri_legendary") {
                            elementIcon = "🐦";
                            elementName = "Colibrí Maravilloso";
                            if (isThreatened) {
                              elementClass = "bg-red-950/40 border-red-500/60 text-red-200 animate-pulse scale-105 shadow-[0_0_15px_rgba(239,68,68,0.4)] relative";
                            } else {
                              elementClass = "bg-purple-950/30 border-purple-500/40 text-purple-300 scale-110 animate-float shadow-[0_0_15px_rgba(168,85,247,0.25)]";
                            }
                          } else {
                            elementIcon = "✨";
                            elementName = elementId.replace("_", " ");
                            elementClass = "bg-indigo-950/30 border-indigo-500/40 text-indigo-300";
                          }
                        }

                        return (
                          <div
                            key={idx}
                            onClick={() => handleAccessibilitySpeak(isThreatened ? `¡Alerta nocturna! ${elementName} bajo amenaza. Protégelo para restaurar la paz.` : `Elemento nocturno: ${elementName}`)}
                            className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer hover:scale-105 border-dashed relative ${elementClass}`}
                          >
                            {isThreatened && (
                              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[8px] w-4.5 h-4.5 flex items-center justify-center font-black animate-bounce z-10 shadow-lg">
                                ⚠️
                              </span>
                            )}
                            <span className="text-2xl">{elementIcon}</span>
                            <span className="text-[8px] font-bold block text-center mt-1 truncate w-full">
                              {elementName}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 p-3 bg-black/30 rounded-2xl border border-white/10 flex items-center justify-between text-xs z-10">
                    <span className="font-body font-medium text-gray-400">
                      Cielos limpios y bioluminiscencia activa en las cumbres andinas.
                    </span>
                    <button
                      onClick={() => changeScreen(Screen.Mapa_Peru_Modo_Oscuro)}
                      className="px-4 py-1.5 bg-yellow-500 hover:bg-yellow-400 text-black font-display font-bold text-[10px] rounded-full transition-colors cursor-pointer"
                    >
                      Volver al Mapa Nocturno
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 5: Donaciones y Elementos Raros (Light Mode) */}
            {currentScreen === Screen.Donaciones_Elementos_Raros && (
              <div id="screen-donations-light" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {/* Left panel: Add family participants with $5 limit check */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg space-y-4">
                  {user.studyType === "familiar" && (
                    <>
                      <div>
                        <h3 className="font-display font-extrabold text-base text-primary">
                          Tus Integrantes Familiares
                        </h3>
                        <p className="font-body text-xs text-gray-500">
                          Agrega familiares. Gratis hasta 3 personas, luego se aplica $5 de aporte.
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {familyMembers.map((name, idx) => (
                          <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs font-semibold flex items-center justify-between">
                            <span>👨‍👩‍👦 {name}</span>
                            {idx >= 3 && (
                              <span className="text-[9px] text-[#006399] bg-[#e0f2fe] px-2 py-0.5 rounded-full font-bold">
                                Plan Premium ($5)
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => {
                          if (familyMembers.length >= 3) {
                            setShowFamilyModal(true);
                          } else {
                            const defaultNames = ["Tía Lucía", "Primo Mateo"];
                            const picked = defaultNames[familyMembers.length - 1] || "Familiar Extra";
                            setFamilyMembers(prev => [...prev, picked]);
                          }
                        }}
                        className="w-full py-2.5 border-2 border-primary border-dashed text-primary font-display font-bold text-xs rounded-full hover:bg-primary/5 transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Agregar integrante familiar (+ $5 USD c/u)</span>
                      </button>
                    </>
                  )}

                  {/* Payment receipt deposit */}
                  <div className={`${user.studyType === "familiar" ? "border-t border-gray-100 pt-4" : ""} space-y-2`}>
                    <h4 className="font-display font-extrabold text-xs text-primary flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-[#0f5238]" />
                      Reportar Comprobante de Aporte
                    </h4>
                    <p className="font-body text-[10px] text-gray-500 leading-snug">
                      ¿Hiciste una transferencia directa a ECOAN o Conservamos por Naturaleza? Sube la boleta de pago aquí para desbloquear de inmediato al Colibrí Maravilloso.
                    </p>

                    <div className="border-2 border-dashed border-[#bfc9c1]/80 rounded-xl p-3 text-center bg-gray-50/50">
                      <button
                        onClick={() => {
                          setForestElements(prev => [...prev, "colibri_legendary"]);
                          setPoints(prev => prev + 500);
                          alert("¡Comprobante procesado con éxito! Se ha verificado tu aporte ecológico. Desbloqueaste al Colibrí Maravilloso y sumaste +500 Pts.");
                        }}
                        className="font-display text-[10px] text-primary font-bold hover:underline cursor-pointer"
                      >
                        [Subir Boleta de Pago y Validar]
                      </button>
                    </div>

                    <span className="text-[9px] text-gray-400 block text-center font-semibold italic">
                      ✓ Aportes 100% Transparentes y de Auditoría Abierta
                    </span>
                  </div>
                </div>

                {/* Right columns: list of actual environmental programs in Peru */}
                <div className="md:col-span-2 bg-white rounded-3xl p-6 border-2 border-[#bfc9c1]/60 shadow-lg space-y-6">
                  <div>
                    <h2 className="font-display font-extrabold text-lg text-[#773400] flex items-center gap-1.5">
                      <Heart className="w-5 h-5 text-tertiary animate-pulse" />
                      Expediciones Solidarias por el Perú
                    </h2>
                    <p className="font-body text-xs text-gray-500">
                      Tus donaciones van directas y sin intermediarios a estas ONGs peruanas que siembran árboles reales en Cusco, Piura y Madre de Dios.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {DONATION_PROJECTS.map((proj) => (
                      <div key={proj.id} className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-extrabold text-primary uppercase block">
                              {proj.ongName}
                            </span>
                            <h4 className="font-display font-bold text-xs text-[#1c1c11] mt-0.5">
                              {proj.title}
                            </h4>
                            <p className="font-body text-[10.5px] text-gray-600 mt-1.5 leading-relaxed">
                              {proj.description}
                            </p>
                          </div>

                          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-2.5 mt-3 text-[10px] text-yellow-900">
                            <strong>Logro real:</strong> {proj.achievements}
                            <div className="text-[9px] text-primary font-bold mt-1">
                              🎁 Recompensa Virtual: {proj.rewardTotemName}
                            </div>
                          </div>

                          <div className="flex gap-2 mt-4">
                            <a
                              href={proj.externalLink}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 py-1.5 bg-primary text-white text-center font-display font-bold text-[10px] rounded-full hover:bg-primary-container transition-colors"
                            >
                              Ir a Donar Externamente
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 13: Donaciones - Modo Oscuro */}
            {currentScreen === Screen.Donaciones_Modo_Oscuro && (
              <div id="screen-donations-dark" className="max-w-xl mx-auto w-full bg-[#1c1c11] text-white rounded-3xl p-6 sm:p-8 border-2 border-white/10 shadow-2xl text-center py-20">
                <span className="text-5xl animate-float block mb-4">💜</span>
                <h3 className="font-display font-black text-xl text-yellow-500">
                  Solidaridad y Elementos Raros (Modo Noche)
                </h3>
                <p className="font-body text-xs text-gray-300 max-w-sm mx-auto mt-2 leading-relaxed">
                  Gracias a tu apoyo voluntario nocturno, más guardaparques indígenas pueden patrullar y resguardar la selva alta del Manu frente a quemas accidentales.
                </p>
                <button
                  onClick={() => changeScreen(Screen.Donaciones_Elementos_Raros)}
                  className="mt-6 px-6 py-2.5 bg-yellow-500 text-black font-display font-bold text-xs rounded-full"
                >
                  Regresar a Donaciones de Día
                </button>
              </div>
            )}

            {/* SCREEN 15: Tienda de Semillas (Light Mode) */}
            {currentScreen === Screen.Tienda_Semillas && (
              <div id="screen-seedstore-light" className="space-y-6 flex-1 text-gray-800">
                {/* Seed Store Header */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl shrink-0">
                      🏪
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-primary flex items-center gap-1.5">
                        Tienda de Semillas y Especies
                      </h3>
                      <p className="font-body text-xs text-gray-500">
                        Canjea tus puntos por flora o fauna para tu ecosistema, o dona para salvar especies vulnerables.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#fdfae7] border border-yellow-200 px-4 py-2 rounded-2xl shrink-0">
                    <span className="text-xl">⭐</span>
                    <div className="text-left">
                      <span className="text-[10px] text-yellow-800 font-bold block uppercase tracking-wider">Tus Puntos</span>
                      <span className="font-display font-black text-sm text-yellow-600">{points} Pts</span>
                    </div>
                  </div>
                </div>

                {/* Filter and controls bar */}
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-3xl border-2 border-[#bfc9c1]/60 shadow-sm">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-gray-400">Raridad:</span>
                    {(["todos", "comun", "raro"] as const).map((r) => (
                      <button
                        key={r}
                        onClick={() => setSeedStoreFilter(r)}
                        className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                          seedStoreFilter === r
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {r === "todos" ? "Todos" : r === "comun" ? "Comunes" : "Raros (Vulnerables)"}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-gray-400">Tipo:</span>
                    {(["todos", "flora", "fauna"] as const).map((tFilter) => (
                      <button
                        key={tFilter}
                        onClick={() => setSeedStoreTypeFilter(tFilter)}
                        className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                          seedStoreTypeFilter === tFilter
                            ? "bg-[#006399] text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {tFilter === "todos" ? "Todos" : tFilter === "flora" ? "Flora 🌿" : "Fauna 🦊"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toast Notification */}
                {showSeedStoreToast && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl text-xs font-semibold flex items-center justify-between shadow ${
                      seedStoreToastType === "success"
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : seedStoreToastType === "error"
                        ? "bg-red-100 text-red-800 border border-red-200"
                        : "bg-blue-100 text-blue-800 border border-blue-200"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {seedStoreToastType === "success" ? "🎉" : seedStoreToastType === "error" ? "⚠️" : "ℹ️"}
                      {seedStoreToastMsg}
                    </span>
                    <button
                      onClick={() => setShowSeedStoreToast(false)}
                      className="font-bold hover:underline cursor-pointer"
                    >
                      Cerrar
                    </button>
                  </motion.div>
                )}

                {/* Grid of Store Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {SEED_STORE_ITEMS.filter((item) => {
                    if (seedStoreFilter !== "todos" && item.rarity !== seedStoreFilter) return false;
                    if (seedStoreTypeFilter !== "todos" && item.type !== seedStoreTypeFilter) return false;
                    return true;
                  }).map((item) => {
                    const isUnlocked = forestElements.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`bg-white rounded-3xl border-2 p-5 flex flex-col justify-between transition-all hover:shadow-md ${
                          isUnlocked
                            ? "border-green-200 bg-green-50/10"
                            : item.rarity === "raro"
                            ? "border-yellow-200 hover:border-yellow-300"
                            : "border-gray-200 hover:border-primary/30"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-4xl">{item.icon}</span>
                            <div className="flex flex-col items-end gap-1">
                              <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                                item.rarity === "raro"
                                  ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                                  : "bg-green-100 text-green-800 border border-green-200"
                              }`}>
                                {item.rarity === "raro" ? "Raro" : "Común"}
                              </span>
                              <span className="text-[8px] text-gray-400 font-mono">
                                {item.region}
                              </span>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-display font-black text-sm text-gray-800">
                              {item.name}
                            </h4>
                            <span className="font-mono text-[10px] text-gray-400 italic block">
                              {item.scientificName}
                            </span>
                            <p className="font-body text-xs text-gray-600 mt-2 leading-relaxed">
                              {item.description}
                            </p>
                            {item.vulnerableStatus && (
                              <span className="text-[9px] text-red-600 font-extrabold block mt-2">
                                🛡️ {item.vulnerableStatus}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-gray-100 pt-4 mt-4 space-y-2">
                          {isUnlocked ? (
                            <div className="w-full py-2 bg-green-100 text-green-800 font-display font-bold text-xs rounded-full text-center flex items-center justify-center gap-1">
                              <span>✓ En tu Ecosistema</span>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1.5">
                              {/* Option 1: Redeem with Points */}
                              <button
                                onClick={() => handleBuyWithPoints(item)}
                                className="w-full py-2 bg-primary text-white font-display font-bold text-xs rounded-full hover:bg-[#2d6a4f] transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                              >
                                <span>Canjear por {item.costPoints} Pts</span>
                              </button>

                              {/* Option 2: Redeem with Donation (Only for Rare) */}
                              {item.rarity === "raro" && item.costDonation && (
                                <button
                                  onClick={() => handleBuyWithDonation(item)}
                                  className="w-full py-1.5 border border-tertiary text-tertiary hover:bg-tertiary/5 font-display font-bold text-[10px] rounded-full transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <span>Dona ${item.costDonation} USD para liberar</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Switch to Donations view */}
                <div className="bg-[#fcf8e3] rounded-3xl p-5 border border-yellow-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <h4 className="font-display font-bold text-xs text-[#773400]">
                      ¿Prefieres hacer una donación directa a ONGs reales?
                    </h4>
                    <p className="font-body text-[10.5px] text-gray-600 mt-1">
                      Conoce las expediciones solidarias y los proyectos de reforestación reales en el Perú.
                    </p>
                  </div>
                  <button
                    onClick={() => changeScreen(Screen.Donaciones_Elementos_Raros)}
                    className="py-2 px-5 bg-tertiary text-white font-display font-bold text-xs rounded-full hover:bg-tertiary-container transition-colors cursor-pointer shrink-0"
                  >
                    Ir a Donaciones Solidarias
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 16: Tienda de Semillas (Modo Oscuro) */}
            {currentScreen === Screen.Tienda_Semillas_Modo_Oscuro && (
              <div id="screen-seedstore-dark" className="space-y-6 flex-1 text-white">
                {/* Seed Store Header */}
                <div className="bg-[#1c1c11] rounded-3xl p-5 border-2 border-white/10 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-3xl shrink-0">
                      🏪
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-yellow-500 flex items-center gap-1.5">
                        Invernadero Cósmico de Semillas (Noche)
                      </h3>
                      <p className="font-body text-xs text-gray-300">
                        Siembra especies bajo el cielo estrellado y ayuda a mitigar la deforestación real.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-black/40 border border-white/10 px-4 py-2 rounded-2xl shrink-0">
                    <span className="text-xl">⭐</span>
                    <div className="text-left">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Tus Puntos</span>
                      <span className="font-display font-black text-sm text-yellow-400">{points} Pts</span>
                    </div>
                  </div>
                </div>

                {/* Filter and controls bar */}
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-black/20 p-4 rounded-3xl border border-white/10 shadow-sm">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-gray-400">Raridad:</span>
                    {(["todos", "comun", "raro"] as const).map((r) => (
                      <button
                        key={r}
                        onClick={() => setSeedStoreFilter(r)}
                        className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                          seedStoreFilter === r
                            ? "bg-yellow-500 text-black"
                            : "bg-white/10 text-gray-300 hover:bg-white/20"
                        }`}
                      >
                        {r === "todos" ? "Todos" : r === "comun" ? "Comunes" : "Raros (Vulnerables)"}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-bold text-gray-400">Tipo:</span>
                    {(["todos", "flora", "fauna"] as const).map((tFilter) => (
                      <button
                        key={tFilter}
                        onClick={() => setSeedStoreTypeFilter(tFilter)}
                        className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                          seedStoreTypeFilter === tFilter
                            ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                            : "bg-white/10 text-gray-300 hover:bg-white/20"
                        }`}
                      >
                        {tFilter === "todos" ? "Todos" : tFilter === "flora" ? "Flora 🌿" : "Fauna 🦊"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toast Notification */}
                {showSeedStoreToast && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl text-xs font-semibold flex items-center justify-between shadow ${
                      seedStoreToastType === "success"
                        ? "bg-green-950 text-green-300 border border-green-800"
                        : seedStoreToastType === "error"
                        ? "bg-red-950 text-red-300 border border-red-800"
                        : "bg-blue-950 text-blue-300 border border-blue-800"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {seedStoreToastType === "success" ? "🎉" : seedStoreToastType === "error" ? "⚠️" : "ℹ️"}
                      {seedStoreToastMsg}
                    </span>
                    <button
                      onClick={() => setShowSeedStoreToast(false)}
                      className="font-bold hover:underline cursor-pointer"
                    >
                      Cerrar
                    </button>
                  </motion.div>
                )}

                {/* Grid of Store Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {SEED_STORE_ITEMS.filter((item) => {
                    if (seedStoreFilter !== "todos" && item.rarity !== seedStoreFilter) return false;
                    if (seedStoreTypeFilter !== "todos" && item.type !== seedStoreTypeFilter) return false;
                    return true;
                  }).map((item) => {
                    const isUnlocked = forestElements.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`bg-[#1c1c11] rounded-3xl border p-5 flex flex-col justify-between transition-all hover:shadow-md ${
                          isUnlocked
                            ? "border-green-500/30 bg-green-500/5"
                            : item.rarity === "raro"
                            ? "border-yellow-500/30 hover:border-yellow-500/60"
                            : "border-white/10 hover:border-yellow-500/20"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-4xl">{item.icon}</span>
                            <div className="flex flex-col items-end gap-1">
                              <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                                item.rarity === "raro"
                                  ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                                  : "bg-green-500/20 text-green-400 border border-green-500/30"
                              }`}>
                                {item.rarity === "raro" ? "Raro" : "Común"}
                              </span>
                              <span className="text-[8px] text-gray-400 font-mono">
                                {item.region}
                              </span>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-display font-black text-sm text-yellow-400">
                              {item.name}
                            </h4>
                            <span className="font-mono text-[10px] text-gray-400 italic block">
                              {item.scientificName}
                            </span>
                            <p className="font-body text-xs text-gray-300 mt-2 leading-relaxed">
                              {item.description}
                            </p>
                            {item.vulnerableStatus && (
                              <span className="text-[9px] text-red-400 font-extrabold block mt-2">
                                🛡️ {item.vulnerableStatus}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-white/10 pt-4 mt-4 space-y-2">
                          {isUnlocked ? (
                            <div className="w-full py-2 bg-green-500/20 text-green-400 font-display font-bold text-xs rounded-full text-center flex items-center justify-center gap-1">
                              <span>✓ En tu Ecosistema</span>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1.5">
                              {/* Option 1: Redeem with Points */}
                              <button
                                onClick={() => handleBuyWithPoints(item)}
                                className="w-full py-2 bg-yellow-500 text-black font-display font-bold text-xs rounded-full hover:bg-yellow-400 transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                              >
                                <span>Canjear por {item.costPoints} Pts</span>
                              </button>

                              {/* Option 2: Redeem with Donation (Only for Rare) */}
                              {item.rarity === "raro" && item.costDonation && (
                                <button
                                  onClick={() => handleBuyWithDonation(item)}
                                  className="w-full py-1.5 border border-yellow-500/30 text-yellow-400 hover:bg-white/5 font-display font-bold text-[10px] rounded-full transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <span>Dona ${item.costDonation} USD para liberar</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Switch to Donations view */}
                <div className="bg-yellow-500/10 rounded-3xl p-5 border border-yellow-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <h4 className="font-display font-bold text-xs text-yellow-400">
                      ¿Prefieres hacer una donación directa a ONGs reales?
                    </h4>
                    <p className="font-body text-[10.5px] text-gray-300 mt-1">
                      Conoce las expediciones solidarias y los proyectos de reforestación reales en el Perú.
                    </p>
                  </div>
                  <button
                    onClick={() => changeScreen(Screen.Donaciones_Modo_Oscuro)}
                    className="py-2 px-5 bg-yellow-500 text-black font-display font-bold text-xs rounded-full hover:bg-yellow-400 transition-colors cursor-pointer shrink-0"
                  >
                    Ir a Donaciones Solidarias
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 6: Biblioteca de Investigación - Cata (Light Mode) */}
            {currentScreen === Screen.Biblioteca_Investigacion_Cata && (
              <div id="screen-library-light" className="space-y-6 flex-1">
                {/* Search and filters header */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-primary flex items-center gap-1.5">
                      <BookOpen className="w-5 h-5 text-tertiary" />
                      Biblioteca Digital de Investigación
                    </h3>
                    <p className="font-body text-xs text-gray-500">
                      Investiga con fuentes oficiales y verídicas sin ruidos de Wikipedia.
                    </p>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <input
                      type="text"
                      placeholder="Buscar por palabra clave..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 sm:w-48 p-2 bg-gray-50 border border-outline-variant rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                    />

                    {/* International info tab toggler */}
                    <button
                      onClick={() => {
                        setSelectedCategory(selectedCategory === "internacional" ? "todos" : "internacional");
                        handleAccessibilitySpeak("Filtrando información de conservación internacional");
                      }}
                      className={`px-3 py-1.5 rounded-xl font-display text-[10px] font-bold border transition-colors ${
                        selectedCategory === "internacional"
                          ? "bg-primary text-white border-primary"
                          : "bg-white text-gray-600 border-[#bfc9c1]"
                      }`}
                    >
                      Info Internacional 🌍
                    </button>
                  </div>
                </div>

                {/* Subcategory tabs */}
                <div className="flex gap-2 overflow-x-auto py-1">
                  {["todos", "Deforestación", "Cuencas de Agua", "Biodiversidad"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        selectedCategory === cat ? "bg-primary text-white" : "bg-white text-gray-500 border border-gray-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Digital Articles & Field Notebook Downloads */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Digital materials list */}
                  <div className="md:col-span-2 space-y-4">
                    {[
                      {
                        title: "Efecto de la Deforestación en el Huallaga Medio",
                        topic: "Deforestación",
                        year: 2025,
                        readTime: "5 min",
                        summary: "Un análisis riguroso realizado por la Universidad Nacional Agraria de la Selva sobre la colonización y pérdidas en San Martín.",
                        isVintage: false,
                        isInternacional: false
                      },
                      {
                        title: "El Glaciar Pastoruri: Pérdida Hidrológica",
                        topic: "Cuencas de Agua",
                        year: 2021,
                        readTime: "8 min",
                        summary: "Estudio sobre el impacto del cambio climático y la pérdida de agua dulce en los valles andinos. (Requiere donación de acceso histórico).",
                        isVintage: true,
                        isInternacional: false
                      },
                      {
                        title: "Rutas Migratorias Mundiales del Oso Andino",
                        topic: "Biodiversidad",
                        year: 2024,
                        readTime: "12 min",
                        summary: "Estudio internacional enlazado con Colombia y Ecuador sobre la fragmentación del bosque andino lluvioso.",
                        isVintage: false,
                        isInternacional: true
                      }
                    ]
                      .filter((art) => {
                        if (selectedCategory === "todos") return true;
                        if (selectedCategory === "internacional") return art.isInternacional;
                        return art.topic === selectedCategory;
                      })
                      .filter((art) => art.title.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((art, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-5 border-2 border-[#bfc9c1]/60 shadow-sm space-y-2.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase">
                                {art.topic} {art.isInternacional && "🌍 Internacional"}
                              </span>
                              <h4 className="font-display font-extrabold text-sm text-[#1c1c11] mt-1">
                                {art.title}
                              </h4>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold">
                              Año {art.year} • {art.readTime}
                            </span>
                          </div>

                          <p className="font-body text-xs text-gray-600 leading-relaxed">
                            {art.summary}
                          </p>

                          <button
                            onClick={() => {
                              if (art.isVintage) {
                                setPaywallYear(art.year);
                                setShowPaywall(true);
                              } else {
                                handleAccessibilitySpeak(`Abriendo artículo ${art.title}`);
                                alert(`Abriendo artículo interactivo de biblioteca: "${art.title}"`);
                              }
                            }}
                            className="text-primary font-display text-[11px] font-extrabold hover:underline block flex items-center gap-1 cursor-pointer"
                          >
                            <span>Estudiar Artículo en Pantalla Completa</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                  </div>

                  {/* Sidebar: Downloadable Field Notebooks */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg space-y-4">
                    <h4 className="font-display font-bold text-xs text-primary uppercase tracking-wider">
                      Descargas Didácticas Escolares
                    </h4>
                    <p className="font-body text-[11px] text-gray-500 leading-snug">
                      Descarga e imprime estas guías ilustradas para tus trabajos de campo de ciencias biológicas.
                    </p>

                    <div className="space-y-2">
                      {[
                        { title: "Cuaderno del Guardián: Costa Norte", format: "PDF - 4.2 MB" },
                        { title: "Fichero de Aves Amenazadas del Perú", format: "PDF - 8.9 MB" },
                        { title: "Guía de Reforestación Comunitaria", format: "PDF - 3.1 MB" }
                      ].map((doc, idx) => (
                        <div key={idx} className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs flex justify-between items-center">
                          <div>
                            <p className="font-bold text-gray-800">{doc.title}</p>
                            <span className="text-[9px] text-gray-400">{doc.format}</span>
                          </div>
                          <button
                            onClick={() => alert(`Iniciando descarga virtual del cuaderno didáctico: ${doc.title}`)}
                            className="p-1 px-2.5 bg-primary text-white font-display text-[9px] font-bold rounded-lg hover:bg-primary-container"
                          >
                            Descargar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 14: Biblioteca - Modo Oscuro */}
            {currentScreen === Screen.Biblioteca_Modo_Oscuro && (
              <div id="screen-library-dark" className="max-w-xl mx-auto w-full bg-[#1c1c11] text-white rounded-3xl p-6 sm:p-8 border-2 border-white/10 shadow-2xl text-center py-20">
                <span className="text-5xl animate-float block mb-4">📖</span>
                <h3 className="font-display font-black text-xl text-yellow-500">
                  Biblioteca de Investigación Nocturna
                </h3>
                <p className="font-body text-xs text-gray-300 max-w-sm mx-auto mt-2 leading-relaxed">
                  Accede a los ficheros e informes satelitales guardados durante el día.
                </p>
                <button
                  onClick={() => changeScreen(Screen.Biblioteca_Investigacion_Cata)}
                  className="mt-6 px-6 py-2.5 bg-yellow-500 text-black font-display font-bold text-xs rounded-full"
                >
                  Regresar a Biblioteca de Día
                </button>
              </div>
            )}

            {/* SCREEN 7: Chat de Ayuda con Cata (Light Mode) */}
            {currentScreen === Screen.Chat_Ayuda_Cata && (
              <div id="screen-chat-light" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 text-gray-800">
                {/* Left Panel: User Profile Data */}
                <div className="bg-white rounded-3xl p-5 border-2 border-[#bfc9c1]/60 shadow-lg space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                      <span className="text-2xl">👤</span>
                      <div>
                        <h3 className="font-display font-extrabold text-sm text-primary">
                          Mi Perfil de Guardián
                        </h3>
                        <p className="font-body text-[10px] text-gray-400">
                          Credenciales y Datos de Registro
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Nombre:</span>
                          <span className="font-bold text-gray-800">{user.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Edad:</span>
                          <span className="font-bold text-gray-800">{user.age} años</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Email:</span>
                          <span className="font-bold text-gray-800 truncate max-w-[150px]">{user.email}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Ecosistema Base:</span>
                          <span className="font-bold text-[#0f5238]">{user.baseEcosystem}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Tipo de Estudio:</span>
                          <span className="font-bold text-primary capitalize">{user.studyType === "joven_activista" ? "Activista" : user.studyType}</span>
                        </div>
                      </div>

                      {/* Study Plan details */}
                      <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-1.5 text-xs">
                        <h4 className="font-display font-bold text-[10px] text-primary uppercase">Horario de Aprendizaje</h4>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Días:</span>
                          <span className="font-semibold text-gray-700">{user.studyPlanDays.join(", ") || "No definido"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Hora:</span>
                          <span className="font-semibold text-gray-700">{user.studyPlanTime || "No definido"}</span>
                        </div>
                      </div>

                      {/* Parent Tutor Details */}
                      {user.tutorName && (
                        <div className="p-3 bg-[#f0fdf4] rounded-2xl border border-green-100 text-[11px] space-y-1 text-green-900">
                          <span className="font-bold block text-primary">Tutor Autorizado ✓</span>
                          <div className="flex justify-between">
                            <span>Nombre:</span>
                            <span className="font-semibold">{user.tutorName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Email:</span>
                            <span className="font-semibold">{user.tutorEmail}</span>
                          </div>
                        </div>
                      )}

                      {/* Totem Animal Details */}
                      {(() => {
                        const userTotem = TOTEM_ANIMALS.find(a => a.id === user.totemAnimal) || TOTEM_ANIMALS[0];
                        return (
                          <div className="p-3 bg-yellow-50/50 rounded-2xl border border-yellow-100 flex gap-3 items-center">
                            <img
                              src={userTotem.image}
                              alt={userTotem.name}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-full object-cover border border-yellow-200 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-[9px] text-yellow-800 font-bold block uppercase">Mi Guía Espiritual</span>
                              <span className="text-xs font-black text-gray-800 block truncate">{userTotem.name}</span>
                              <span className="text-[9px] text-red-600 font-bold block truncate">{userTotem.vulnerableStatus}</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  <button
                    onClick={() => changeScreen(Screen.Registro_Aventura)}
                    className="w-full py-2 border border-gray-200 hover:border-primary text-gray-600 hover:text-primary font-display font-bold text-xs rounded-full transition-colors cursor-pointer"
                  >
                    Editar Datos de Registro
                  </button>
                </div>

                {/* Right Panel: Chat with Cata */}
                <div className="md:col-span-2 bg-white rounded-3xl border-2 border-[#bfc9c1]/60 shadow-lg flex flex-col h-[500px]">
                  {/* Chat header */}
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-primary/5 rounded-t-3xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xl animate-bounce">
                        🦉
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-sm text-primary">
                          Charla con Cata
                        </h3>
                        <span className="font-body text-[10px] text-green-600 font-bold">
                          ● Espíritu de los Bosques • En Línea
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => changeScreen(Screen.Mapa_Peru_Cata)}
                      className="font-display text-[10px] font-extrabold text-primary hover:underline cursor-pointer text-right"
                    >
                      Volver al Mapa
                    </button>
                  </div>

                  {/* Predefined prompt helpers */}
                  <div className="p-2 border-b border-gray-50 flex gap-1.5 overflow-x-auto bg-gray-50/50">
                    {[
                      "¿Qué es Geobosques?",
                      "¿Cómo cuido los queñuales?",
                      "¿Qué hace mi espíritu guía?",
                      "¿Cómo donar real?"
                    ].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setChatInput(preset)}
                        className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] font-bold text-gray-600 whitespace-nowrap hover:border-primary transition-colors cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  {/* Chat messages canvas */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {chatMessages.map((msg) => {
                      const isCata = msg.sender === "cata";
                      return (
                        <div
                          key={msg.id}
                          className={`flex gap-2.5 ${isCata ? "" : "flex-row-reverse"}`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-lg ${
                              isCata ? "bg-primary text-white" : "bg-gray-100"
                            }`}
                          >
                            {isCata ? "🦉" : "🧒"}
                          </div>
                          <div
                            className={`max-w-[75%] p-3.5 rounded-2xl text-xs font-body leading-relaxed shadow-sm ${
                              isCata
                                ? "bg-primary/5 border border-primary/10 text-gray-800"
                                : "bg-primary text-white"
                            }`}
                          >
                            <p>{msg.text}</p>
                            <span className="text-[8px] text-gray-400 block mt-1.5 text-right font-medium">
                              {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Chat input form */}
                  <form
                    onSubmit={handleChatSubmit}
                    className="p-3 border-t border-gray-100 flex gap-2 rounded-b-3xl"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Escribe tu pregunta ecológica para Cata..."
                      className="flex-1 p-3 bg-gray-50 border border-outline-variant rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      type="submit"
                      className="p-3 bg-primary text-white rounded-2xl hover:bg-[#2d6a4f] transition-transform active:scale-95 cursor-pointer shadow flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* SCREEN 10: Chat de Ayuda - Modo Oscuro */}
            {currentScreen === Screen.Chat_Ayuda_Modo_Oscuro && (
              <div id="screen-chat-dark" className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 text-white">
                {/* Left Panel: User Profile Data */}
                <div className="bg-[#1c1c11] rounded-3xl p-5 border-2 border-white/10 shadow-2xl space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
                      <span className="text-2xl">👤</span>
                      <div>
                        <h3 className="font-display font-extrabold text-sm text-yellow-500">
                          Mi Perfil de Guardián
                        </h3>
                        <p className="font-body text-[10px] text-gray-400">
                          Credenciales (Modo Noche)
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 bg-black/30 rounded-2xl border border-white/5 space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Nombre:</span>
                          <span className="font-bold text-yellow-400">{user.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Edad:</span>
                          <span className="font-bold text-yellow-400">{user.age} años</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Email:</span>
                          <span className="font-bold text-yellow-400 truncate max-w-[150px]">{user.email}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Ecosistema Base:</span>
                          <span className="font-bold text-yellow-500">{user.baseEcosystem}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Tipo de Estudio:</span>
                          <span className="font-bold text-yellow-500 capitalize">{user.studyType === "joven_activista" ? "Activista" : user.studyType}</span>
                        </div>
                      </div>

                      {/* Study Plan details */}
                      <div className="p-3 bg-black/30 rounded-2xl border border-white/5 space-y-1.5 text-xs">
                        <h4 className="font-display font-bold text-[10px] text-yellow-500 uppercase">Horario de Aprendizaje</h4>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Días:</span>
                          <span className="font-semibold text-gray-300">{user.studyPlanDays.join(", ") || "No definido"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Hora:</span>
                          <span className="font-semibold text-gray-300">{user.studyPlanTime || "No definido"}</span>
                        </div>
                      </div>

                      {/* Parent Tutor Details */}
                      {user.tutorName && (
                        <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20 text-[11px] space-y-1 text-yellow-100">
                          <span className="font-bold block text-yellow-500">Tutor Autorizado ✓</span>
                          <div className="flex justify-between">
                            <span>Nombre:</span>
                            <span className="font-semibold">{user.tutorName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Email:</span>
                            <span className="font-semibold">{user.tutorEmail}</span>
                          </div>
                        </div>
                      )}

                      {/* Totem Animal Details */}
                      {(() => {
                        const userTotem = TOTEM_ANIMALS.find(a => a.id === user.totemAnimal) || TOTEM_ANIMALS[0];
                        return (
                          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex gap-3 items-center">
                            <img
                              src={userTotem.image}
                              alt={userTotem.name}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-[9px] text-yellow-500 font-bold block uppercase">Mi Guía Espiritual</span>
                              <span className="text-xs font-black text-white block truncate">{userTotem.name}</span>
                              <span className="text-[9px] text-red-400 font-bold block truncate">{userTotem.vulnerableStatus}</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  <button
                    onClick={() => changeScreen(Screen.Registro_Modo_Oscuro)}
                    className="w-full py-2 border border-white/10 hover:border-yellow-500 text-gray-400 hover:text-yellow-500 font-display font-bold text-xs rounded-full transition-colors cursor-pointer"
                  >
                    Editar Datos de Registro
                  </button>
                </div>

                {/* Right Panel: Chat with Cata */}
                <div className="md:col-span-2 bg-[#1c1c11] border-2 border-white/10 rounded-3xl shadow-2xl flex flex-col h-[500px]">
                  {/* Chat header */}
                  <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40 text-white rounded-t-3xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-yellow-500 text-black flex items-center justify-center text-xl">
                        🦉
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-sm text-yellow-500">
                          Cata Nocturna (Espíritu Estelar)
                        </h3>
                        <span className="font-body text-[10px] text-yellow-300">
                          ● En sintonía orbital • En Línea
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => changeScreen(Screen.Mapa_Peru_Modo_Oscuro)}
                      className="font-display text-[10px] font-bold text-yellow-500 hover:underline cursor-pointer"
                    >
                      Volver al Mapa
                    </button>
                  </div>

                  {/* Predefined prompt helpers */}
                  <div className="p-2 border-b border-white/10 flex gap-1.5 overflow-x-auto bg-black/20">
                    {[
                      "¿Qué es Geobosques?",
                      "¿Cómo cuido los queñuales?",
                      "¿Qué hace mi espíritu guía?",
                      "¿Cómo donar real?"
                    ].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setChatInput(preset)}
                        className="px-3 py-1 bg-black/40 border border-white/10 rounded-full text-[10px] font-bold text-gray-300 whitespace-nowrap hover:border-yellow-500 transition-colors cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  {/* Chat messages canvas */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {chatMessages.map((msg) => {
                      const isCata = msg.sender === "cata";
                      return (
                        <div
                          key={msg.id}
                          className={`flex gap-2.5 ${isCata ? "" : "flex-row-reverse"}`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-lg ${
                              isCata ? "bg-yellow-500 text-black" : "bg-white/10"
                            }`}
                          >
                            {isCata ? "🦉" : "🧒"}
                          </div>
                          <div
                            className={`max-w-[75%] p-3.5 rounded-2xl text-xs font-body leading-relaxed shadow-sm ${
                              isCata
                                ? "bg-white/5 border border-white/10 text-gray-200"
                                : "bg-yellow-500 text-black font-semibold"
                            }`}
                          >
                            <p>{msg.text}</p>
                            <span className="text-[8px] text-gray-400 block mt-1.5 text-right font-medium">
                              {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Chat input form */}
                  <form
                    onSubmit={handleChatSubmit}
                    className="p-3 border-t border-white/10 flex gap-2 rounded-b-3xl"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Escribe tu pregunta ecológica para Cata..."
                      className="flex-1 p-3 bg-black/40 border border-white/20 rounded-2xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                    <button
                      type="submit"
                      className="p-3 bg-yellow-500 text-black rounded-2xl hover:bg-yellow-400 transition-transform active:scale-95 cursor-pointer shadow flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            )}

            {buyingItemWithDonation && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`w-full max-w-md rounded-3xl p-6 shadow-2xl border ${
                    isDarkMode ? "bg-[#1c1c11] text-white border-white/10" : "bg-white text-gray-800 border-gray-100"
                  }`}
                >
                  <div className="text-center space-y-3">
                    <span className="text-5xl animate-float block">💝</span>
                    <h3 className={`font-display font-black text-lg ${isDarkMode ? "text-yellow-500" : "text-primary"}`}>
                      Donación Solidaria por Especie Rara
                    </h3>
                    <p className="font-body text-xs text-gray-400 max-w-sm mx-auto">
                      Estás a punto de simular una donación real de <strong className="text-green-600">${buyingItemWithDonation.costDonation} USD</strong> a la organización peruana <strong className="text-primary">Conservamos por Naturaleza</strong> para la protección directa del hábitat del <strong>{buyingItemWithDonation.name}</strong>.
                    </p>
                  </div>

                  <div className={`my-5 p-4 rounded-2xl border ${isDarkMode ? "bg-black/40 border-white/10" : "bg-gray-50 border-gray-100"} space-y-2 text-xs`}>
                    <div className="flex justify-between font-bold">
                      <span>Especie Desbloqueada:</span>
                      <span>{buyingItemWithDonation.icon} {buyingItemWithDonation.name}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-gray-400">
                      <span>Estado UICN:</span>
                      <span className="text-red-500 font-bold">{buyingItemWithDonation.vulnerableStatus}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Recompensa Virtual:</span>
                      <span className="text-green-600 font-bold">+200 Puntos de Aprendizaje</span>
                    </div>
                    <div className="border-t border-dashed border-gray-300 my-2 pt-2 flex justify-between text-sm font-black">
                      <span>Monto Voluntario:</span>
                      <span className="text-green-600">${buyingItemWithDonation.costDonation} USD</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setBuyingItemWithDonation(null)}
                      className={`flex-1 py-2.5 rounded-full font-display font-bold text-xs border cursor-pointer ${
                        isDarkMode ? "border-white/10 hover:bg-white/5 text-gray-300" : "border-gray-200 hover:bg-gray-50 text-gray-600"
                      }`}
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => confirmDonationPurchase(buyingItemWithDonation)}
                      className={`flex-1 py-2.5 rounded-full font-display font-bold text-xs cursor-pointer ${
                        isDarkMode ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-primary text-white hover:bg-primary-container"
                      }`}
                    >
                      Confirmar Donación Simbólica
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. APP BOTTOM NAVIGATION BAR */}
      {[
        Screen.Mis_Modulos_Aprendizaje,
        Screen.Mapa_Peru_Cata,
        Screen.Mi_Ecosistema_Virtual,
        Screen.Donaciones_Elementos_Raros,
        Screen.Biblioteca_Investigacion_Cata,
        Screen.Chat_Ayuda_Cata,
        Screen.Mi_Ecosistema_Modo_Oscuro,
        Screen.Mis_Modulos_Modo_Oscuro,
        Screen.Chat_Ayuda_Modo_Oscuro,
        Screen.Mapa_Peru_Modo_Oscuro,
        Screen.Donaciones_Modo_Oscuro,
        Screen.Biblioteca_Modo_Oscuro,
      ].includes(currentScreen) && (
        <FooterNav currentScreen={currentScreen} onScreenChange={changeScreen} />
      )}

      {/* 4. REUSABLE SYSTEM DIALOG MODALS */}
      <VintagePaywall
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        year={paywallYear}
        onDonateConfirm={() => {
          setShowPaywall(false);
          setPoints(prev => prev + 100);
          alert("¡Acceso Histórico Concedido! Muchas gracias por apoyar la reforestación andina real. Se sumó +100 Pts.");
        }}
      />

      <FamilyLimitModal
        isOpen={showFamilyModal}
        onClose={() => setShowFamilyModal(false)}
        currentCount={familyMembers.length}
        onAddConfirm={(name) => {
          setShowFamilyModal(false);
          setFamilyMembers(prev => [...prev, name]);
          setPoints(prev => prev + 150);
          alert(`¡${name} se ha sumado a la expedición familiar! Se aplicó tu cargo y se sumó +150 Pts.`);
        }}
      />

      <GerminationQuiz
        isOpen={showQuizModal}
        onClose={() => setShowQuizModal(false)}
        region={quizRegion}
        onQuizSuccess={() => {
          setPoints(prev => prev + 50);
          // Unlock appropriate seed inside ecosystem
          if (quizRegion === "Costa") {
            setForestElements(prev => [...prev, "algarrobo_seed"]);
          } else if (quizRegion === "Sierra") {
            setForestElements(prev => [...prev, "queñua_seed"]);
          } else {
            setForestElements(prev => [...prev, "ceiba_seed"]);
          }
          alert("¡Cuestionario superado! Has obtenido +50 Pts y tu planta ha comenzado a germinar en el Bosque Virtual.");
        }}
      />

      <PushNotificationToast
        show={showPushToast}
        message={pushMessage}
        onClose={() => setShowPushToast(false)}
      />
    </div>
  );
}
