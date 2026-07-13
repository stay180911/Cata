export enum Screen {
  Registro_Aventura = "REGISTRO_AVENTURA", // Screen 1
  Mis_Modulos_Aprendizaje = "MIS_MODULOS_APRENDIZAJE", // Screen 2
  Mapa_Peru_Cata = "MAPA_PERU_CATA", // Screen 3
  Mi_Ecosistema_Virtual = "MI_ECOSISTEMA_VIRTUAL", // Screen 4
  Donaciones_Elementos_Raros = "DONACIONES_ELEMENTOS_RAROS", // Screen 5
  Biblioteca_Investigacion_Cata = "BIBLIOTECA_INVESTIGACION_CATA", // Screen 6
  Chat_Ayuda_Cata = "CHAT_AYUDA_CATA", // Screen 7
  Mi_Ecosistema_Modo_Oscuro = "MI_ECOSISTEMA_MODO_OSCURO", // Screen 8
  Mis_Modulos_Modo_Oscuro = "MIS_MODULOS_MODO_OSCURO", // Screen 9
  Chat_Ayuda_Modo_Oscuro = "CHAT_AYUDA_MODO_OSCURO", // Screen 10
  Mapa_Peru_Modo_Oscuro = "MAPA_PERU_MODO_OSCURO", // Screen 11
  Registro_Modo_Oscuro = "REGISTRO_MODO_OSCURO", // Screen 12
  Donaciones_Modo_Oscuro = "DONACIONES_MODO_OSCURO", // Screen 13
  Biblioteca_Modo_Oscuro = "BIBLIOTECA_MODO_OSCURO", // Screen 14
  Tienda_Semillas = "TIENDA_SEMILLAS", // Screen 15
  Tienda_Semillas_Modo_Oscuro = "TIENDA_SEMILLAS_MODO_OSCURO", // Screen 16
}

export type Region = "Costa" | "Sierra" | "Selva";

export type Language = "es" | "en" | "qu" | "ay"; // Español, English, Quechua, Aymara

export type CustomizationType = "estudiantil" | "familiar" | "joven_activista";

export interface TotemAnimal {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  habitat: string;
  image: string;
  vulnerableStatus: string;
}

export interface UserRegistration {
  name: string;
  age: number;
  email: string;
  studyType: CustomizationType;
  preferredTime: string[];
  moduleIntensity: number;
  totemAnimal: string; // id of animal
  baseEcosystem: Region;
  infoFormat: "resumida" | "general_educativo";
  tutorName?: string;
  tutorEmail?: string;
  tutorApproved?: boolean;
  studyPlanDays: string[]; // e.g., ["Lunes", "Miércoles", "Viernes"]
  studyPlanTime: string; // e.g., "16:00"
}

export interface GeobosqueAlert {
  id: string;
  region: Region;
  department: string;
  lossAreaHectares: number;
  dateDetected: string;
  intensity: "Baja" | "Media" | "Crítica";
  coordinates: string;
}

export interface LearningModule {
  id: string;
  region: Region;
  title: string;
  order: number;
  unlocked: boolean;
  completed: boolean;
  generalDescription: string;
  deforestation5Years: string;
  causeEffectFactors: { cause: string; effect: string }[];
  activePrograms: { name: string; type: "gubernamental" | "ong"; role: string }[];
  actorsRoles: { actor: string; role: string }[];
  curiousFacts: string[];
  homeSolutions: string[];
  evidenceSource: string;
  publishedYear: number;
  isVintageInfo?: boolean; // older than 3 years
}

export interface DonationProject {
  id: string;
  title: string;
  ongName: string;
  region: Region;
  description: string;
  achievements: string;
  rewardTotemId: string;
  rewardTotemName: string;
  externalLink: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "cata";
  text: string;
  timestamp: Date;
}
