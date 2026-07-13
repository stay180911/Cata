import React, { useState } from "react";
import { Screen, Language } from "../types";
import { TRANSLATIONS } from "../data";
import { Globe, Sun, Moon, Award, ChevronDown } from "lucide-react";

interface HeaderProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  points: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onScreenChange,
  lang,
  setLang,
  points,
}) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const isDarkMode = [
    Screen.Mi_Ecosistema_Modo_Oscuro,
    Screen.Mis_Modulos_Modo_Oscuro,
    Screen.Chat_Ayuda_Modo_Oscuro,
    Screen.Mapa_Peru_Modo_Oscuro,
    Screen.Registro_Modo_Oscuro,
    Screen.Donaciones_Modo_Oscuro,
    Screen.Biblioteca_Modo_Oscuro,
    Screen.Tienda_Semillas_Modo_Oscuro,
  ].includes(currentScreen);

  const toggleTheme = () => {
    // Map current screen to its opposite theme screen
    switch (currentScreen) {
      case Screen.Registro_Aventura:
        onScreenChange(Screen.Registro_Modo_Oscuro);
        break;
      case Screen.Registro_Modo_Oscuro:
        onScreenChange(Screen.Registro_Aventura);
        break;
      case Screen.Mis_Modulos_Aprendizaje:
        onScreenChange(Screen.Mis_Modulos_Modo_Oscuro);
        break;
      case Screen.Mis_Modulos_Modo_Oscuro:
        onScreenChange(Screen.Mis_Modulos_Aprendizaje);
        break;
      case Screen.Mapa_Peru_Cata:
        onScreenChange(Screen.Mapa_Peru_Modo_Oscuro);
        break;
      case Screen.Mapa_Peru_Modo_Oscuro:
        onScreenChange(Screen.Mapa_Peru_Cata);
        break;
      case Screen.Mi_Ecosistema_Virtual:
        onScreenChange(Screen.Mi_Ecosistema_Modo_Oscuro);
        break;
      case Screen.Mi_Ecosistema_Modo_Oscuro:
        onScreenChange(Screen.Mi_Ecosistema_Virtual);
        break;
      case Screen.Donaciones_Elementos_Raros:
        onScreenChange(Screen.Donaciones_Modo_Oscuro);
        break;
      case Screen.Donaciones_Modo_Oscuro:
        onScreenChange(Screen.Donaciones_Elementos_Raros);
        break;
      case Screen.Biblioteca_Investigacion_Cata:
        onScreenChange(Screen.Biblioteca_Modo_Oscuro);
        break;
      case Screen.Biblioteca_Modo_Oscuro:
        onScreenChange(Screen.Biblioteca_Investigacion_Cata);
        break;
      case Screen.Chat_Ayuda_Cata:
        onScreenChange(Screen.Chat_Ayuda_Modo_Oscuro);
        break;
      case Screen.Chat_Ayuda_Modo_Oscuro:
        onScreenChange(Screen.Chat_Ayuda_Cata);
        break;
      case Screen.Tienda_Semillas:
        onScreenChange(Screen.Tienda_Semillas_Modo_Oscuro);
        break;
      case Screen.Tienda_Semillas_Modo_Oscuro:
        onScreenChange(Screen.Tienda_Semillas);
        break;
      default:
        break;
    }
  };

  const getLanguageLabel = (l: Language) => {
    switch (l) {
      case "es":
        return "Español";
      case "en":
        return "English";
      case "qu":
        return "Quechua";
      case "ay":
        return "Aymara";
    }
  };

  return (
    <header
      id="app-header"
      className={`w-full sticky top-0 z-40 transition-colors duration-300 border-b ${
        isDarkMode
          ? "bg-[#14140c]/90 text-white border-white/10"
          : "bg-[#fdfae7]/95 text-[#1c1c11] border-[#bfc9c1]/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* App Title */}
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg cursor-pointer hover:scale-105 transition-transform ${
              isDarkMode ? "bg-primary text-[#002114]" : "bg-primary text-white"
            }`}
            onClick={() => onScreenChange(isDarkMode ? Screen.Mapa_Peru_Modo_Oscuro : Screen.Mapa_Peru_Cata)}
          >
            🌱
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-primary">
            Cata
          </span>
        </div>

        {/* Dynamic score & levels */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
          <Award className="w-4 h-4 text-tertiary" />
          <span className="font-body font-bold text-xs">
            Nivel 12 • {points} Pts
          </span>
        </div>

        {/* Global actions: Translate & Dark/Light mode toggle */}
        <div className="flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="lang-selector-btn"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border shadow-sm cursor-pointer select-none outline-none ${
                isDarkMode
                  ? "bg-[#1c1c11]/80 border-white/20 text-white hover:bg-white/10"
                  : "bg-white border-gray-200 text-[#1c1c11] hover:bg-gray-50"
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-primary" />
              <span>{getLanguageLabel(lang)}</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isLangOpen ? "rotate-180 text-primary" : "text-gray-400"}`} />
            </button>

            {isLangOpen && (
              <>
                {/* Backdrop overlay to handle outside click dismissal on both desktop & mobile */}
                <div
                  id="lang-backdrop"
                  className="fixed inset-0 z-40 bg-transparent"
                  onClick={() => setIsLangOpen(false)}
                />
                <div
                  id="lang-dropdown-menu"
                  className={`absolute right-0 mt-2 w-36 rounded-2xl shadow-xl overflow-hidden z-50 border transition-all duration-200 ${
                    isDarkMode
                      ? "bg-[#1c1c11] border-white/10 text-white"
                      : "bg-white border-gray-100 text-[#1c1c11]"
                  }`}
                >
                  {(["es", "en", "qu", "ay"] as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        isDarkMode
                          ? "hover:bg-white/5 text-gray-200"
                          : "hover:bg-gray-50 text-gray-800"
                      } ${lang === l ? "text-primary dark:text-yellow-400 font-extrabold bg-primary/5 dark:bg-yellow-400/5" : ""}`}
                    >
                      <span>{getLanguageLabel(l)}</span>
                      {lang === l && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Day / Night toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all active:scale-95 border cursor-pointer ${
              isDarkMode
                ? "bg-[#1c1c11]/80 border-white/20 text-yellow-300 hover:bg-white/10"
                : "bg-white border-gray-200 text-primary hover:bg-gray-50"
            }`}
            title="Cambiar Modo Día/Noche"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
