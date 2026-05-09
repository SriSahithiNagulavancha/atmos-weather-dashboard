import { motion } from "framer-motion";

const Rain = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[1px] h-6 bg-white/40"
          initial={{ y: -100, x: Math.random() * window.innerWidth + Math.sin(i) * 50 }}
          animate={{ y: window.innerHeight + 100 }}
          transition={{
            duration: 0.8 + Math.random(),
            repeat: Infinity,
            delay: Math.random(),
          }}
        />
      ))}
    </div>
  );
};

const Snow = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/70 rounded-full"
          initial={{ y: -50, x: Math.random() * window.innerWidth + Math.sin(i) * 50 }}
          animate={{ y: window.innerHeight + 50, x: "+=20" }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random(),
          }}
        />
      ))}
    </div>
  );
};

const Fog = () => {
  return (
    <motion.div
      className="absolute inset-0 bg-white/10 blur-3xl"
      animate={{ opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 6, repeat: Infinity }}
    />
  );
};

const SunGlow = () => {
  return (
    <motion.div
      className="absolute inset-0 bg-yellow-200/10"
      animate={{ opacity: [0.1, 0.25, 0.1] }}
      transition={{ duration: 5, repeat: Infinity }}
    />
  );
};

const WeatherEffects = ({ condition }) => {
  switch (condition) {
    case "Rain":
      return <Rain />;
    case "Snow":
      return <Snow />;
    case "Mist":
    case "Fog":
      return <Fog />;
    case "Clear":
      return <SunGlow />;
    default:
      return null;
  }
};

export default WeatherEffects;
