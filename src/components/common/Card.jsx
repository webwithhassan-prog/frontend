import { motion } from "framer-motion";

// Fades in as soon as any part of it is on screen. It used to wait for 30%
// of the card, which a card much taller than the screen can never reach — a
// month with 80 sales stayed invisible.
// revealOnScroll={false} for cards inside a horizontal slider: one parked
// off to the side isn't on screen at all, so it would slide in blank.
const Card = ({ children, className = "", padding = "p-6", revealOnScroll = true }) => {
  return (
    <motion.div
      className={`bg-white border border-brand-blue-pale rounded-2xl shadow-md ${padding} ${className}`}
      initial={revealOnScroll ? { opacity: 0, y: 20 } : false}
      whileInView={revealOnScroll ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: "some" }}
      whileHover={{ y: -6, boxShadow: "0 12px 24px rgba(30,58,138,0.15)" }}
      transition={{
        default: { duration: 0.35 },
        y: { type: "spring", stiffness: 300, damping: 20 },
      }}
    >
      {children}
    </motion.div>
  );
};

export default Card;
