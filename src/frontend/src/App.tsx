import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

// ─── Constants ──────────────────────────────────────────────────────────────
const BIRTHDAY = new Date("2026-03-12T00:00:00");
const NAME = "Muteen";

function getTimeLeft(): TimeLeft {
  const total = BIRTHDAY.getTime() - Date.now();
  if (total <= 0)
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, total };
}

// ─── Star field ─────────────────────────────────────────────────────────────
const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 2,
  delay: Math.random() * 5,
}));

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  tx: (Math.random() - 0.5) * 200,
  delay: Math.random() * 8,
  duration: Math.random() * 6 + 6,
  size: Math.random() * 8 + 4,
}));

// ─── Geometric SVG Pattern ───────────────────────────────────────────────────
function IslamicPattern() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="islamic"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="oklch(0.78 0.16 75)" strokeWidth="0.8">
            <polygon points="40,10 46,30 66,24 50,40 66,56 46,50 40,70 34,50 14,56 30,40 14,24 34,30" />
            <polygon points="40,20 44,32 56,28 48,38 56,48 44,44 40,56 36,44 24,48 32,38 24,28 36,32" />
            <circle cx="40" cy="40" r="8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic)" />
    </svg>
  );
}

// ─── Crescent Moon SVG ───────────────────────────────────────────────────────
function CrescentMoon({
  size = 120,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="moonGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="oklch(0.95 0.08 85)" />
          <stop offset="100%" stopColor="oklch(0.78 0.16 75)" />
        </radialGradient>
      </defs>
      <path
        d="M 60 10 A 50 50 0 1 1 60 110 A 35 35 0 1 0 60 10 Z"
        fill="url(#moonGrad)"
        style={{ filter: "drop-shadow(0 0 15px oklch(0.88 0.12 80 / 0.8))" }}
      />
    </svg>
  );
}

// ─── Star SVG ────────────────────────────────────────────────────────────────
function StarSVG({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="10,1 12.4,7.6 19.5,7.6 13.8,11.8 16,18.5 10,14.3 4,18.5 6.2,11.8 0.5,7.6 7.6,7.6"
        fill="oklch(0.88 0.12 80)"
        opacity="0.9"
      />
    </svg>
  );
}

// ─── Corner Ornament ─────────────────────────────────────────────────────────
function OrnamentCorner() {
  return (
    <svg
      aria-hidden="true"
      width="80"
      height="80"
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke="oklch(0.78 0.16 75)" strokeWidth="1">
        <path d="M 5 5 L 40 5 L 40 10 L 10 10 L 10 40 L 5 40 Z" />
        <path d="M 15 15 L 35 15 L 35 18 L 18 18 L 18 35 L 15 35 Z" />
        <circle cx="35" cy="35" r="8" />
        <circle cx="35" cy="35" r="4" />
        <line x1="35" y1="27" x2="35" y2="20" />
        <line x1="43" y1="35" x2="50" y2="35" />
      </g>
    </svg>
  );
}

// ─── Countdown Unit ──────────────────────────────────────────────────────────
function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      className="countdown-card rounded-xl px-4 py-5 flex flex-col items-center min-w-[80px] sm:min-w-[100px]"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <motion.span
        key={value}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="font-display text-4xl sm:text-5xl font-bold shimmer-text"
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span
        className="text-xs sm:text-sm mt-2 tracking-widest uppercase"
        style={{ color: "oklch(0.65 0.05 80)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

// ─── Pre-Birthday Page ───────────────────────────────────────────────────────
function CountdownPage({ timeLeft }: { timeLeft: TimeLeft }) {
  return (
    <motion.div
      key="countdown"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "oklch(0.10 0.05 260)" }}
      data-ocid="countdown.page"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('/assets/generated/islamic-night-bg.dim_1920x1080.jpg')",
        }}
      />

      <IslamicPattern />

      {/* Stars */}
      {STARS.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: "oklch(0.92 0.05 85)",
              "--duration": `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-12 max-w-2xl mx-auto">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mb-6 animate-moon-glow"
        >
          <CrescentMoon size={100} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h1
            className="font-arabic text-5xl sm:text-6xl mb-2 shimmer-text"
            data-ocid="countdown.section"
          >
            في انتظار يوم مبارك
          </h1>
          <p
            className="font-display text-base sm:text-lg tracking-widest mb-1"
            style={{ color: "oklch(0.65 0.05 80)" }}
          >
            Awaiting a Blessed Day for {NAME}
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="w-48 h-px my-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.78 0.16 75), transparent)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-3 sm:gap-5 flex-wrap justify-center mb-8"
          data-ocid="countdown.panel"
        >
          <CountdownUnit value={timeLeft.days} label="Days" />
          <span className="font-display text-4xl sm:text-5xl shimmer-text self-center">
            :
          </span>
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <span className="font-display text-4xl sm:text-5xl shimmer-text self-center">
            :
          </span>
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <span className="font-display text-4xl sm:text-5xl shimmer-text self-center">
            :
          </span>
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="countdown-card rounded-2xl px-8 py-4 text-center"
        >
          <p
            className="font-display text-sm sm:text-base tracking-widest"
            style={{ color: "oklch(0.78 0.16 75)" }}
          >
            March 12, 2026
          </p>
          <p
            className="font-arabic text-lg sm:text-xl mt-1"
            style={{ color: "oklch(0.88 0.12 80)" }}
          >
            ٢٢ رمضان ١٤٤٧ هـ
          </p>
          <p
            className="font-display text-xs tracking-widest mt-1"
            style={{ color: "oklch(0.55 0.05 80)" }}
          >
            22 Ramadan 1447 AH
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex gap-3 mt-8 items-center"
        >
          <StarSVG size={12} />
          <StarSVG size={18} />
          <StarSVG size={12} />
        </motion.div>
      </div>

      <div className="absolute top-4 left-4 opacity-30">
        <OrnamentCorner />
      </div>
      <div
        className="absolute top-4 right-4 opacity-30"
        style={{ transform: "scaleX(-1)" }}
      >
        <OrnamentCorner />
      </div>
      <div
        className="absolute bottom-4 left-4 opacity-30"
        style={{ transform: "scaleY(-1)" }}
      >
        <OrnamentCorner />
      </div>
      <div
        className="absolute bottom-4 right-4 opacity-30"
        style={{ transform: "scale(-1)" }}
      >
        <OrnamentCorner />
      </div>
    </motion.div>
  );
}

// ─── Birthday Page ────────────────────────────────────────────────────────────
function BirthdayPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <motion.div
      key="birthday"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="relative min-h-screen overflow-hidden flex flex-col items-center"
      style={{ background: "oklch(0.10 0.05 260)" }}
      data-ocid="birthday.page"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('/assets/generated/islamic-night-bg.dim_1920x1080.jpg')",
        }}
      />

      <IslamicPattern />

      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.78 0.16 75)" }}
      />

      {STARS.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: "oklch(0.92 0.05 85)",
              "--duration": `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute bottom-0 pointer-events-none"
          style={
            {
              left: `${p.x}%`,
              "--tx": `${p.tx}px`,
              animation: `particleFly ${p.duration}s ease-in infinite`,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        >
          <StarSVG size={p.size} />
        </div>
      ))}

      <div className="absolute top-4 left-4 opacity-40">
        <OrnamentCorner />
      </div>
      <div
        className="absolute top-4 right-4 opacity-40"
        style={{ transform: "scaleX(-1)" }}
      >
        <OrnamentCorner />
      </div>
      <div
        className="absolute bottom-4 left-4 opacity-40"
        style={{ transform: "scaleY(-1)" }}
      >
        <OrnamentCorner />
      </div>
      <div
        className="absolute bottom-4 right-4 opacity-40"
        style={{ transform: "scale(-1)" }}
      >
        <OrnamentCorner />
      </div>

      {visible && (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 flex flex-col items-center text-center px-6 py-16 max-w-3xl mx-auto w-full"
        >
          <motion.div variants={fadeUp} className="mb-6 animate-moon-glow">
            <CrescentMoon size={120} />
          </motion.div>

          <motion.div variants={fadeUp} data-ocid="birthday.section">
            <h1 className="font-arabic text-6xl sm:text-8xl mb-1 shimmer-text leading-tight">
              عيد ميلاد سعيد
            </h1>
            <p
              className="font-display text-xl sm:text-2xl tracking-[0.3em] uppercase"
              style={{ color: "oklch(0.78 0.16 75)" }}
            >
              Happy Birthday, {NAME}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 my-8 w-full max-w-md"
          >
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.78 0.16 75))",
              }}
            />
            <StarSVG size={20} />
            <CrescentMoon size={32} />
            <StarSVG size={20} />
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.78 0.16 75), transparent)",
              }}
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="countdown-card rounded-2xl px-8 py-4 mb-8 text-center animate-glow"
          >
            <p
              className="font-arabic text-2xl sm:text-3xl"
              style={{ color: "oklch(0.88 0.12 80)" }}
            >
              ٢٢ رمضان ١٤٤٧ هـ
            </p>
            <p
              className="font-display text-sm tracking-widest mt-1"
              style={{ color: "oklch(0.65 0.05 80)" }}
            >
              22 Ramadan 1447 AH
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="countdown-card rounded-2xl px-8 py-6 mb-6 max-w-xl w-full islamic-border"
            data-ocid="birthday.card"
          >
            <p
              className="font-arabic text-2xl sm:text-3xl leading-relaxed mb-3"
              style={{ color: "oklch(0.88 0.12 80)" }}
            >
              بارك الله فيك يا {NAME} وجعل هذا اليوم مباركاً عليك
            </p>
            <p
              className="font-serif text-sm sm:text-base italic leading-relaxed"
              style={{ color: "oklch(0.70 0.05 80)" }}
            >
              May Allah bless you, {NAME}, and make this day blessed for you
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="countdown-card rounded-2xl px-8 py-6 mb-6 max-w-xl w-full"
            data-ocid="birthday.panel"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <div
                className="w-8 h-px"
                style={{ background: "oklch(0.78 0.16 75)" }}
              />
              <span
                className="font-display text-xs tracking-widest uppercase"
                style={{ color: "oklch(0.78 0.16 75)" }}
              >
                Quran
              </span>
              <div
                className="w-8 h-px"
                style={{ background: "oklch(0.78 0.16 75)" }}
              />
            </div>
            <p
              className="font-arabic text-xl sm:text-2xl leading-relaxed mb-3"
              style={{ color: "oklch(0.88 0.12 80)" }}
            >
              وَهُوَ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ
            </p>
            <p
              className="font-serif text-sm italic leading-relaxed"
              style={{ color: "oklch(0.70 0.05 80)" }}
            >
              "And He is the One Who created you from a single soul"
            </p>
            <p
              className="font-display text-xs tracking-widest mt-2"
              style={{ color: "oklch(0.55 0.05 80)" }}
            >
              — Al-A'raf 7:189
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="countdown-card rounded-2xl px-8 py-6 mb-8 max-w-xl w-full islamic-border"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <div
                className="w-8 h-px"
                style={{ background: "oklch(0.78 0.16 75)" }}
              />
              <span
                className="font-display text-xs tracking-widest uppercase"
                style={{ color: "oklch(0.78 0.16 75)" }}
              >
                {"Du'a"}
              </span>
              <div
                className="w-8 h-px"
                style={{ background: "oklch(0.78 0.16 75)" }}
              />
            </div>
            <p
              className="font-arabic text-xl sm:text-2xl leading-relaxed mb-3"
              style={{ color: "oklch(0.88 0.12 80)" }}
            >
              اللهم بارك في عمر {NAME} وزده علماً وإيماناً وتقى
            </p>
            <p
              className="font-serif text-sm italic leading-relaxed"
              style={{ color: "oklch(0.70 0.05 80)" }}
            >
              O Allah, bless {NAME}'s age and increase him in knowledge, faith,
              and piety
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-4 items-center">
            <StarSVG size={10} />
            <StarSVG size={16} />
            <StarSVG size={22} />
            <CrescentMoon size={40} />
            <StarSVG size={22} />
            <StarSVG size={16} />
            <StarSVG size={10} />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="font-display text-xs tracking-widest mt-12 opacity-50"
            style={{ color: "oklch(0.65 0.05 80)" }}
          >
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              Built with ♥ using caffeine.ai
            </a>
          </motion.p>
        </motion.div>
      )}
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);
  const isBirthday = timeLeft.total <= 0;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isBirthday ? (
        <BirthdayPage key="birthday" />
      ) : (
        <CountdownPage key="countdown" timeLeft={timeLeft} />
      )}
    </AnimatePresence>
  );
}
