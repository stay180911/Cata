import React from "react";
import { Screen } from "../types";
import { Map, TreePine, BookOpen, MessageSquare } from "lucide-react";

interface FooterNavProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export const FooterNav: React.FC<FooterNavProps> = ({
  currentScreen,
  onScreenChange,
}) => {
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

  // Determine active item
  const isMapaActive = [Screen.Mapa_Peru_Cata, Screen.Mapa_Peru_Modo_Oscuro].includes(currentScreen);
  const isEcosistemaActive = [
    Screen.Mi_Ecosistema_Virtual,
    Screen.Mi_Ecosistema_Modo_Oscuro,
    Screen.Tienda_Semillas,
    Screen.Tienda_Semillas_Modo_Oscuro,
  ].includes(currentScreen);
  const isBibliotecaActive = [Screen.Biblioteca_Investigacion_Cata, Screen.Biblioteca_Modo_Oscuro].includes(currentScreen);
  const isPerfilActive = [Screen.Chat_Ayuda_Cata, Screen.Chat_Ayuda_Modo_Oscuro].includes(currentScreen);

  const navigateTo = (tab: "mapa" | "ecosistema" | "biblioteca" | "perfil") => {
    if (isDarkMode) {
      switch (tab) {
        case "mapa":
          onScreenChange(Screen.Mapa_Peru_Modo_Oscuro);
          break;
        case "ecosistema":
          onScreenChange(Screen.Mi_Ecosistema_Modo_Oscuro);
          break;
        case "biblioteca":
          onScreenChange(Screen.Biblioteca_Modo_Oscuro);
          break;
        case "perfil":
          onScreenChange(Screen.Chat_Ayuda_Modo_Oscuro);
          break;
      }
    } else {
      switch (tab) {
        case "mapa":
          onScreenChange(Screen.Mapa_Peru_Cata);
          break;
        case "ecosistema":
          onScreenChange(Screen.Mi_Ecosistema_Virtual);
          break;
        case "biblioteca":
          onScreenChange(Screen.Biblioteca_Investigacion_Cata);
          break;
        case "perfil":
          onScreenChange(Screen.Chat_Ayuda_Cata);
          break;
      }
    }
  };

  return (
    <nav
      id="app-bottom-nav"
      className={`w-full border-t sticky bottom-0 z-30 transition-colors duration-300 ${
        isDarkMode
          ? "bg-[#14140c]/95 border-white/10 text-white"
          : "bg-[#fdfae7]/95 border-[#bfc9c1]/50 text-[#1c1c11]"
      }`}
    >
      <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-between">
        {/* MAPA TAB */}
        <button
          onClick={() => navigateTo("mapa")}
          className={`flex flex-col items-center gap-1 flex-1 py-1 text-center transition-all cursor-pointer active:scale-95 group`}
        >
          <div
            className={`p-1.5 rounded-xl transition-colors ${
              isMapaActive
                ? "bg-primary text-white"
                : isDarkMode
                ? "text-gray-400 group-hover:bg-white/5"
                : "text-gray-500 group-hover:bg-primary/5"
            }`}
          >
            <Map className="w-5 h-5" />
          </div>
          <span
            className={`font-body text-[11px] font-bold transition-colors ${
              isMapaActive ? "text-primary font-extrabold" : "text-gray-400"
            }`}
          >
            Mapa
          </span>
        </button>

        {/* ECOSISTEMA TAB */}
        <button
          onClick={() => navigateTo("ecosistema")}
          className={`flex flex-col items-center gap-1 flex-1 py-1 text-center transition-all cursor-pointer active:scale-95 group`}
        >
          <div
            className={`p-1.5 rounded-xl transition-colors ${
              isEcosistemaActive
                ? "bg-primary text-white"
                : isDarkMode
                ? "text-gray-400 group-hover:bg-white/5"
                : "text-gray-500 group-hover:bg-primary/5"
            }`}
          >
            <TreePine className="w-5 h-5" />
          </div>
          <span
            className={`font-body text-[11px] font-bold transition-colors ${
              isEcosistemaActive ? "text-primary font-extrabold" : "text-gray-400"
            }`}
          >
            Ecosistema
          </span>
        </button>

        {/* BIBLIOTECA TAB */}
        <button
          onClick={() => navigateTo("biblioteca")}
          className={`flex flex-col items-center gap-1 flex-1 py-1 text-center transition-all cursor-pointer active:scale-95 group`}
        >
          <div
            className={`p-1.5 rounded-xl transition-colors ${
              isBibliotecaActive
                ? "bg-primary text-white"
                : isDarkMode
                ? "text-gray-400 group-hover:bg-white/5"
                : "text-gray-500 group-hover:bg-primary/5"
            }`}
          >
            <BookOpen className="w-5 h-5" />
          </div>
          <span
            className={`font-body text-[11px] font-bold transition-colors ${
              isBibliotecaActive ? "text-primary font-extrabold" : "text-gray-400"
            }`}
          >
            Biblioteca
          </span>
        </button>

        {/* PERFIL (CHAT DE AYUDA) TAB */}
        <button
          onClick={() => navigateTo("perfil")}
          className={`flex flex-col items-center gap-1 flex-1 py-1 text-center transition-all cursor-pointer active:scale-95 group`}
        >
          <div
            className={`p-1.5 rounded-xl transition-colors ${
              isPerfilActive
                ? "bg-primary text-white"
                : isDarkMode
                ? "text-gray-400 group-hover:bg-white/5"
                : "text-gray-500 group-hover:bg-primary/5"
            }`}
          >
            <MessageSquare className="w-5 h-5" />
          </div>
          <span
            className={`font-body text-[11px] font-bold transition-colors ${
              isPerfilActive ? "text-primary font-extrabold" : "text-gray-400"
            }`}
          >
            Perfil
          </span>
        </button>
      </div>
    </nav>
  );
};
