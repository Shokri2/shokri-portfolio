import { motion } from "framer-motion";
import { profile } from "../data.js";
import { ease } from "../ease.js";

const CODE = `import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
const app = express();
app.use(helmet());
app.use("/api/auth", rateLimit({ max: 20 }));
router.post("/appointments", protect, async (req, res) => {
  const slot = await Shift.findAvailable(req.body);
  const appt = await Appointment.create({ ...slot });
  res.status(201).json(appt);
});
export function useCart() {
  return useContext(CartContext);
}
const token = jwt.sign({ id, role }, SECRET);
res.cookie("token", token, { httpOnly: true });
await pgm.createTable("orders", { id: "id" });
const schema = Joi.object({ email: Joi.string().email() });
<Route path="/admin" element={<Protected role="admin" />} />`;

export default function Portrait() {
  return (
    <div className="relative mx-auto aspect-square w-[280px] sm:w-[360px] lg:w-[420px]">
      <svg
        className="spin-slow absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
        viewBox="0 0 200 200"
      >
        <defs>
          <path id="c" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
        </defs>
        <text className="fill-primary/60 font-mono" fontSize="6.4" letterSpacing="2.2">
          <textPath href="#c">
            REACT · NODE.JS · EXPRESS · POSTGRESQL · MONGODB · AI AGENTS · TTS · ASR ·{" "}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-full border border-primary/30 bg-card">
        <div className="absolute inset-0 overflow-hidden opacity-50">
          <pre className="code-scroll whitespace-pre p-6 font-mono text-[10px] leading-[1.7] text-primary/70">
            {CODE + "\n" + CODE}
          </pre>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,transparent_20%,hsl(224_45%_5%/0.85)_75%)]" />
        <div className="absolute inset-[14%] flex items-center justify-center rounded-full border border-primary/40 bg-background/70 backdrop-blur-sm">
          <span className="font-display text-[5.5rem] sm:text-[7rem] font-extrabold tracking-tighter text-primary">
            {profile.initials}
          </span>
          <span className="absolute bottom-[18%] font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
            FULL&nbsp;STACK&nbsp;·&nbsp;AI
          </span>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, ease }}
        className="absolute -right-2 bottom-8 flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-2 font-mono text-xs backdrop-blur"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="h-2 w-2 rounded-full bg-primary" />
        </span>
        Open to work
      </motion.div>
    </div>
  );
}
