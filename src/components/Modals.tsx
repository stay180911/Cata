import React, { useState } from "react";
import { X, ShieldCheck, DollarSign, Sparkles, Sprout, Heart, Upload, AlertTriangle, Bell } from "lucide-react";

// Modal 1: Vintage paywall for articles > 3 years old
interface VintagePaywallProps {
  isOpen: boolean;
  onClose: () => void;
  onDonateConfirm: () => void;
  year: number;
}

export const VintagePaywall: React.FC<VintagePaywallProps> = ({
  isOpen,
  onClose,
  onDonateConfirm,
  year,
}) => {
  const [voucher, setVoucher] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setVoucher(e.dataTransfer.files[0]);
    }
  };

  const handleSimulatedUnlock = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onDonateConfirm();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-[#fdfae7] border-2 border-primary-container max-w-md w-full rounded-3xl p-6 relative shadow-2xl text-[#1c1c11]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
        >
          <X className="w-5 h-5 text-primary" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-tertiary">
            <Heart className="w-8 h-8 text-tertiary animate-pulse" />
          </div>

          <h3 className="font-display font-extrabold text-xl text-[#773400] mb-2">
            Información Histórica Protegida ({year})
          </h3>

          <p className="font-body text-sm text-gray-700 leading-relaxed mb-4">
            Para preservar información de más de 3 años de antigüedad, solicitamos una pequeña donación de apoyo ecológico de <strong className="text-primary font-bold">$1.00 USD</strong>. Esto ayuda de manera directa a financiar las brigadas comunitarias de patrullaje en el norte y la selva.
          </p>

          {/* Drag & Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-4 mb-4 text-center cursor-pointer transition-all ${
              dragActive ? "border-primary bg-primary/10" : "border-[#bfc9c1]/60 bg-white"
            }`}
          >
            <Upload className="w-6 h-6 text-[#707973] mx-auto mb-1.5" />
            <p className="font-body text-xs font-semibold text-gray-600">
              {voucher ? `✓ ${voucher.name}` : "Arrastra tu comprobante de donación aquí o haz click"}
            </p>
            <input
              type="file"
              className="hidden"
              id="voucher-input"
              onChange={(e) => e.target.files && setVoucher(e.target.files[0])}
            />
            <label htmlFor="voucher-input" className="font-display text-[10px] text-primary hover:underline block mt-1">
              Seleccionar archivo local
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleSimulatedUnlock}
              disabled={loading}
              className="w-full py-3 px-4 bg-primary text-white font-display font-bold text-sm rounded-full shadow-lg hover:bg-primary-container transition-all active:scale-98 cursor-pointer disabled:opacity-50"
            >
              {loading ? "Verificando aporte..." : "Donar $1 USD y Desbloquear"}
            </button>
            <button
              onClick={onClose}
              className="w-full py-2 px-4 bg-transparent text-[#707973] font-display font-bold text-xs hover:underline cursor-pointer"
            >
              Volver atrás
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Modal 2: Family member limit expansion popup
interface FamilyLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddConfirm: (name: string) => void;
  currentCount: number;
}

export const FamilyLimitModal: React.FC<FamilyLimitModalProps> = ({
  isOpen,
  onClose,
  onAddConfirm,
  currentCount,
}) => {
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setError("Por favor escribe el nombre de tu familiar");
      return;
    }
    onAddConfirm(newName);
    setNewName("");
    setError("");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-[#fdfae7] border-2 border-secondary max-w-md w-full rounded-3xl p-6 relative shadow-2xl text-[#1c1c11]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors"
        >
          <X className="w-5 h-5 text-secondary" />
        </button>

        <form onSubmit={handleSubmit} className="text-center">
          <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-secondary">
            <DollarSign className="w-8 h-8 text-secondary" />
          </div>

          <h3 className="font-display font-extrabold text-xl text-[#004972] mb-2">
            Ampliación del Plan Familiar
          </h3>

          <p className="font-body text-sm text-gray-700 leading-relaxed mb-4">
            El plan familiar gratuito incluye hasta <strong className="text-primary font-bold">3 participantes</strong> (ya tienes {currentCount}). Para registrar más integrantes, se aplica un pago único de <strong className="text-secondary font-bold">$5.00 USD por cada persona adicional</strong> para el mantenimiento del servidor de conservación.
          </p>

          <div className="bg-white rounded-2xl p-4 border border-[#bfc9c1] text-left mb-4">
            <label className="font-display font-bold text-xs text-[#1c1c11] block mb-1">
              Nombre del Familiar Extra
            </label>
            <input
              type="text"
              placeholder="Ej. Tío Carlos"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            {error && <p className="text-red-500 font-body text-xs mt-1">{error}</p>}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border border-[#bfc9c1] text-gray-700 font-display font-bold text-sm rounded-full hover:bg-gray-100 transition-all cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-secondary text-white font-display font-bold text-sm rounded-full hover:bg-secondary-container transition-all cursor-pointer"
            >
              Pagar $5 y Añadir
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal 3: Knowledge verification quiz for forest germination
interface GerminationQuizProps {
  isOpen: boolean;
  onClose: () => void;
  onQuizSuccess: () => void;
  region: string;
}

export const GerminationQuiz: React.FC<GerminationQuizProps> = ({
  isOpen,
  onClose,
  onQuizSuccess,
  region,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  if (!isOpen) return null;

  // Let's create localized questions based on Region
  const getQuestion = () => {
    switch (region) {
      case "Costa":
        return {
          question: "¿Por qué las raíces del algarrobo costeño pueden llegar hasta 60 metros bajo tierra?",
          options: [
            "Para anclarse fuertemente frente a los vientos huracanados del desierto.",
            "Para absorber el agua subterránea profunda en épocas de sequías extremas.",
            "Para absorber minerales alcalinos de las rocas salinas del mar de Grau."
          ],
          correct: 1,
          feedbackCorrect: "¡Excelente! Gracias a sus larguísimas raíces, el algarrobo regula el agua subterránea evitando la desertificación del norte peruano. ¡Has germinado una semilla de Ceiba!",
          feedbackWrong: "No es correcto. El algarrobo excava tan profundo en busca de depósitos de agua subterránea vital para la llanura norteña. ¡Revisa el módulo e inténtalo de nuevo!"
        };
      case "Sierra":
        return {
          question: "¿Cómo ayuda el queñual o 'árbol de papel' andino a proteger los ríos y lagunas de altura?",
          options: [
            "Actúa como un pararrayos natural en las tempestades de la puna.",
            "Sus hojas absorben la neblina andina, filtrando y dosificando el agua limpia hacia los ríos en la época seca.",
            "Sus raíces absorben todo el azufre protegiendo los cultivos locales de papa."
          ],
          correct: 1,
          feedbackCorrect: "¡Es correcto! El queñual es una esponja de humedad que alimenta los manantiales altoandinos de los que dependemos todos. ¡Has germinado una Flor de Cantuta!",
          feedbackWrong: "Casi, pero la principal función del queñual es actuar como esponja hídrica andina recolectando la neblina. ¡Vuelve a repasar el módulo!"
        };
      case "Selva":
      default:
        return {
          question: "¿Por qué la deforestación de la castaña amazónica pone en peligro a las abejas de la selva?",
          options: [
            "Porque las abejas usan la madera dura de la castaña para tallar sus nidos.",
            "Porque la castaña solo se reproduce si una abeja gigante específica la poliniza; sin el árbol sano, la abeja desaparece.",
            "Porque el polen de la castaña cura el veneno de los avispas invasoras."
          ],
          correct: 1,
          feedbackCorrect: "¡Sublime! La relación de polinización es tan estrecha que si talas el bosque natural, extingues a la abeja que hace posible su vida. ¡Has sembrado un Orquídea silvestre!",
          feedbackWrong: "No es exacto. Hay un equilibrio perfecto de polinización simbiótica entre las abejas gigantes y la castaña amazónica. ¡Lee con calma e inténtalo de nuevo!"
        };
    }
  };

  const q = getQuestion();

  const handleVerify = () => {
    if (selectedAnswer === null) return;
    setSubmitted(true);
    if (selectedAnswer === q.correct) {
      setIsCorrect(true);
      setFeedback(q.feedbackCorrect);
    } else {
      setIsCorrect(false);
      setFeedback(q.feedbackWrong);
    }
  };

  const handleNext = () => {
    if (isCorrect) {
      onQuizSuccess();
    }
    // reset state
    setSelectedAnswer(null);
    setSubmitted(false);
    setFeedback("");
    setIsCorrect(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-[#fdfae7] border-2 border-[#2d6a4f] max-w-md w-full rounded-3xl p-6 relative shadow-2xl text-[#1c1c11]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
        >
          <X className="w-5 h-5 text-primary" />
        </button>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sprout className="w-6 h-6 text-primary animate-bounce" />
            <span className="font-display font-extrabold text-[#0f5238] text-sm">
              Tu Bosque Crece: Germinador Virtual
            </span>
          </div>

          <h4 className="font-display font-bold text-base mb-4 leading-snug">
            {q.question}
          </h4>

          <div className="space-y-2 mb-4">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedAnswer(idx)}
                className={`w-full p-3.5 rounded-2xl text-left font-body text-xs font-semibold border-2 transition-all cursor-pointer block ${
                  selectedAnswer === idx
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-outline-variant hover:border-[#707973] bg-white"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {submitted && (
            <div
              className={`p-4 rounded-2xl mb-4 border text-xs font-body leading-relaxed ${
                isCorrect
                  ? "bg-green-50 border-green-200 text-green-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              <div className="flex items-center gap-1.5 font-display font-bold mb-1">
                {isCorrect ? (
                  <>
                    <Sparkles className="w-4 h-4 text-green-600 animate-spin" />
                    <span>¡Respuesta Correcta! (+50 Pts)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>Respuesta Incorrecta</span>
                  </>
                )}
              </div>
              <p>{feedback}</p>
            </div>
          )}

          <div className="flex gap-2">
            {!submitted ? (
              <button
                onClick={handleVerify}
                disabled={selectedAnswer === null}
                className="w-full py-3 bg-primary text-white font-display font-bold text-sm rounded-full shadow-lg hover:bg-[#2d6a4f] transition-all disabled:opacity-50 cursor-pointer"
              >
                Verificar Sabiduría
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="w-full py-3 bg-tertiary text-white font-display font-bold text-sm rounded-full shadow-lg hover:bg-tertiary-container transition-all cursor-pointer"
              >
                {isCorrect ? "Germinar y Continuar" : "Volver a Intentar"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Modal 4: Custom Push Notification Toast Card
interface PushNotificationProps {
  show: boolean;
  message: string;
  onClose: () => void;
}

export const PushNotificationToast: React.FC<PushNotificationProps> = ({
  show,
  message,
  onClose,
}) => {
  if (!show) return null;

  return (
    <div className="fixed bottom-20 right-4 max-w-sm w-full bg-[#1c1c11] text-white border-2 border-primary rounded-2xl p-4 shadow-2xl z-50 flex gap-3 animate-bounce">
      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
        <Bell className="w-5 h-5 text-white animate-swing" />
      </div>
      <div className="flex-1">
        <h5 className="font-display font-bold text-xs text-primary flex items-center justify-between">
          <span>Notificación de Cata</span>
          <button onClick={onClose} className="p-0.5 hover:text-red-400">
            <X className="w-3.5 h-3.5" />
          </button>
        </h5>
        <p className="font-body text-[11px] text-gray-300 mt-1 leading-snug">
          {message}
        </p>
      </div>
    </div>
  );
};
