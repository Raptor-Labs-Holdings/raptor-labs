import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Bot,
  Braces,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  CreditCard,
  Database,
  FileText,
  GitBranch,
  Mail,
  MessageSquare,
  MousePointer2,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import raptorMark from "@/assets/raptor-mark.png";

const displayFont = "var(--font-display)";
const bodyFont = "var(--font-sans)";
const monoFont = "var(--font-mono)";

type SceneProps = {
  caption: string;
  label: string;
  children: ReactNode;
};

function Scene({ caption, label, children }: SceneProps) {
  return (
    <div className="py-2">
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-ring"
      >
        <svg
          viewBox="0 0 640 280"
          role="img"
          aria-label={caption}
          className="h-auto w-full min-w-[560px]"
        >
          {children}
        </svg>
      </div>
      <p className="mt-3 font-mono type-caption text-lavender">{caption}</p>
    </div>
  );
}

function FlowPath({
  d,
  reducedMotion,
  delay = 0,
  testId,
}: {
  d: string;
  reducedMotion: boolean | null;
  delay?: number;
  testId?: string;
}) {
  return (
    <g data-testid={testId}>
      <path d={d} fill="none" stroke="var(--border)" strokeWidth="1.5" />
      <motion.path
        d={d}
        fill="none"
        stroke="var(--lavender)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="1 9"
        initial={{ opacity: reducedMotion ? 0.7 : 0, strokeDashoffset: 0 }}
        animate={{ opacity: 0.9, strokeDashoffset: reducedMotion ? 0 : -40 }}
        transition={{
          opacity: { duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : delay },
          strokeDashoffset: {
            duration: reducedMotion ? 0 : 3,
            delay: reducedMotion ? 0 : delay,
            repeat: reducedMotion ? 0 : Infinity,
            ease: "linear",
          },
        }}
      />
    </g>
  );
}

function SceneLabel({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="9" letterSpacing="1.2">
      {children}
    </text>
  );
}

function AIWorkflowGraphic() {
  const reducedMotion = useReducedMotion();
  const intake = [
    { label: "Customer brief", y: 78, Icon: FileText },
    { label: "Sales enquiry", y: 126, Icon: MessageSquare },
    { label: "Weekly report", y: 174, Icon: ClipboardCheck },
  ];

  return (
    <Scene
      caption="intake → AI draft → human approval → ready"
      label="AI workflow illustration: incoming work becomes an AI draft, receives human approval, and is ready to use"
    >
      <rect x="12" y="28" width="170" height="218" rx="12" fill="var(--surface)" stroke="var(--border)" />
      <SceneLabel x={30} y={53}>WORK INTAKE</SceneLabel>
      {intake.map(({ label, y, Icon }, i) => (
        <motion.g
          key={label}
          initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.12 + i * 0.12 }}
        >
          <rect x="28" y={y - 18} width="138" height="36" rx="7" fill="var(--card)" stroke="var(--border)" />
          <Icon x="40" y={y - 8} width="16" height="16" color="var(--lavender)" strokeWidth="1.5" />
          <text x="65" y={y + 4} fill="var(--foreground)" fontFamily={bodyFont} fontSize="10.5">{label}</text>
        </motion.g>
      ))}
      <path d="M42 214 H150" stroke="var(--border)" />
      <circle cx="42" cy="226" r="3" fill="var(--primary-glow)" />
      <text x="52" y="230" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="9">One repeatable process</text>

      {intake.map(({ y }, i) => (
        <FlowPath key={y} d={`M182 ${y} C220 ${y} 218 140 252 140`} reducedMotion={reducedMotion} delay={0.3 + i * 0.18} />
      ))}

      <circle cx="294" cy="140" r="44" fill="var(--card)" stroke="var(--primary-glow)" strokeWidth="1.2" />
      <circle cx="294" cy="140" r="32" fill="var(--accent)" />
      <Sparkles x="280" y="126" width="28" height="28" color="var(--foreground)" strokeWidth="1.4" />
      <motion.g
        data-testid="workflow-orbit"
        animate={{ rotate: reducedMotion ? 0 : 360 }}
        transition={{ duration: reducedMotion ? 0 : 10, repeat: reducedMotion ? 0 : Infinity, ease: "linear" }}
        style={{ transformOrigin: "294px 140px", transformBox: "view-box" }}
      >
        <circle cx="294" cy="140" r="53" fill="none" stroke="var(--lavender)" strokeOpacity="0.45" strokeDasharray="2 8" />
        <rect x="290" y="83" width="8" height="8" rx="2" fill="var(--primary-glow)" />
      </motion.g>
      <SceneLabel x={258} y={216}>AI WORKFLOW</SceneLabel>

      <FlowPath d="M348 140 H372" reducedMotion={reducedMotion} delay={0.7} testId="workflow-review-path" />
      <rect x="374" y="74" width="126" height="132" rx="11" fill="var(--surface)" stroke="var(--border)" />
      <SceneLabel x={390} y={98}>HUMAN REVIEW</SceneLabel>
      <UserCheck x="420" y="108" width="32" height="32" color="var(--lavender)" strokeWidth="1.4" />
      <text x="437" y="159" textAnchor="middle" fill="var(--foreground)" fontFamily={displayFont} fontSize="12">You stay in control</text>
      {["Context", "Quality", "Approval"].map((item, i) => (
        <motion.g
          key={item}
          initial={{ opacity: reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.8 + i * 0.15 }}
        >
          <Check x="391" y={166 + i * 12} width="10" height="10" color="var(--primary-glow)" />
          <text x="406" y={175 + i * 12} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">{item}</text>
        </motion.g>
      ))}

      <FlowPath d="M500 140 H522" reducedMotion={reducedMotion} delay={1.1} />
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 1.05 }}
      >
        <rect x="524" y="88" width="104" height="104" rx="12" fill="var(--accent)" stroke="var(--primary-glow)" strokeOpacity="0.7" />
        <CheckCircle2 x="560" y="104" width="32" height="32" color="var(--lavender)" strokeWidth="1.4" />
        <text x="576" y="155" textAnchor="middle" fill="var(--foreground)" fontFamily={displayFont} fontSize="13" fontWeight="500">Ready to use</text>
        <text x="576" y="174" textAnchor="middle" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="9">Work moves forward</text>
      </motion.g>
    </Scene>
  );
}

function SkillCreationGraphic() {
  const reducedMotion = useReducedMotion();
  const ingredients = [
    { label: "Instructions", detail: "How your team thinks", y: 72, Icon: FileText },
    { label: "Tools", detail: "What it can use", y: 138, Icon: Braces },
    { label: "Guardrails", detail: "Where people step in", y: 204, Icon: ShieldCheck },
  ];
  const destinations = [
    { label: "Sales", y: 76 },
    { label: "Projects", y: 140 },
    { label: "Reviews", y: 204 },
  ];

  return (
    <Scene
      caption="your expertise → one reusable skill → consistent work"
      label="AI skill creation illustration: instructions, tools and guardrails assemble into a reusable quote-builder skill"
    >
      <SceneLabel x={18} y={35}>YOUR EXPERTISE</SceneLabel>
      {ingredients.map(({ label, detail, y, Icon }, i) => (
        <motion.g
          key={label}
          initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.14 }}
        >
          <rect x="14" y={y - 25} width="172" height="52" rx="9" fill="var(--surface)" stroke="var(--border)" />
          <rect x="26" y={y - 14} width="30" height="30" rx="7" fill="var(--accent)" />
          <Icon x="34" y={y - 6} width="14" height="14" color="var(--lavender)" strokeWidth="1.5" />
          <text x="68" y={y - 2} fill="var(--foreground)" fontFamily={displayFont} fontSize="12" fontWeight="500">{label}</text>
          <text x="68" y={y + 14} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">{detail}</text>
        </motion.g>
      ))}
      {ingredients.map(({ y }, i) => (
        <FlowPath key={y} d={`M186 ${y} C214 ${y} 210 140 232 140`} reducedMotion={reducedMotion} delay={0.35 + i * 0.15} />
      ))}

      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.35 }}
        style={{ transformOrigin: "330px 140px", transformBox: "view-box" }}
      >
        <rect x="234" y="30" width="204" height="220" rx="12" fill="var(--surface)" stroke="var(--primary-glow)" strokeOpacity="0.8" />
        <rect x="234" y="30" width="204" height="42" rx="12" fill="var(--accent)" />
        <path d="M234 72 H438" stroke="var(--border)" />
        <Bot x="251" y="42" width="18" height="18" color="var(--lavender)" strokeWidth="1.5" />
        <SceneLabel x={278} y={56}>REUSABLE SKILL</SceneLabel>
        <text x="336" y="98" textAnchor="middle" fill="var(--foreground)" fontFamily={monoFont} fontSize="12">skill: quote-builder</text>
        <path d="M254 112 H418" stroke="var(--border)" />
        {["Understand the brief", "Apply your rules", "Build the quote"].map((step, i) => (
          <g key={step}>
            <motion.rect
              x="254"
              y={128 + i * 33}
              width="164"
              height="25"
              rx="6"
              fill="var(--card)"
              stroke="var(--border)"
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.65 + i * 0.16 }}
            />
            <motion.path
              d={`M264 ${140 + i * 33} l4 4 l7 -8`}
              fill="none"
              stroke="var(--primary-glow)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reducedMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.9 + i * 0.16 }}
            />
            <text x="285" y={144 + i * 33} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="9.5">{step}</text>
          </g>
        ))}
        <motion.rect
          data-testid="skill-progress"
          x="254"
          y="231"
          width="164"
          height="3"
          rx="1.5"
          fill="var(--primary-glow)"
          initial={{ scaleX: reducedMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : 0.7 }}
          style={{ transformOrigin: "254px 232px", transformBox: "view-box" }}
        />
      </motion.g>

      {destinations.map(({ label, y }, i) => (
        <g key={label}>
          <FlowPath d={`M438 140 C468 140 462 ${y} 492 ${y}`} reducedMotion={reducedMotion} delay={1.15 + i * 0.14} />
          <motion.g
            initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 1.2 + i * 0.14 }}
          >
            <rect x="494" y={y - 22} width="132" height="44" rx="8" fill="var(--card)" stroke="var(--border)" />
            <Sparkles x="508" y={y - 9} width="17" height="17" color="var(--lavender)" strokeWidth="1.4" />
            <text x="536" y={y + 5} fill="var(--foreground)" fontFamily={displayFont} fontSize="12">{label}</text>
            <Check x="600" y={y - 7} width="13" height="13" color="var(--primary-glow)" />
          </motion.g>
        </g>
      ))}
    </Scene>
  );
}

function CustomSoftwareGraphic() {
  const reducedMotion = useReducedMotion();

  return (
    <Scene
      caption="your process → a focused product → software your team owns"
      label="Custom software illustration: a tailored team workspace assembles with navigation, project information and an activity chart"
    >
      <rect x="12" y="14" width="616" height="250" rx="13" fill="var(--surface)" stroke="var(--border)" />
      <path d="M12 54 H628" stroke="var(--border)" />
      <rect x="28" y="29" width="12" height="12" rx="3" fill="var(--primary)" />
      <text x="50" y="39" fill="var(--foreground)" fontFamily={displayFont} fontSize="12" fontWeight="500">Your workspace</text>
      {[0, 1, 2].map((i) => <circle key={i} cx={574 + i * 14} cy="34" r="3" fill="var(--muted-foreground)" fillOpacity="0.5" />)}

      <rect x="12" y="55" width="132" height="208" fill="var(--card)" fillOpacity="0.45" />
      <path d="M144 55 V264" stroke="var(--border)" />
      <SceneLabel x={30} y={82}>WORKSPACE</SceneLabel>
      {["Overview", "Projects", "Clients", "Activity"].map((item, i) => (
        <motion.g
          key={item}
          initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.15 + i * 0.1 }}
        >
          {i === 1 && <rect x="23" y={104 + i * 34} width="110" height="27" rx="6" fill="var(--accent)" />}
          <rect x="31" y={112 + i * 34} width="8" height="8" rx="2" fill={i === 1 ? "var(--primary-glow)" : "var(--muted-foreground)"} fillOpacity={i === 1 ? 1 : 0.55} />
          <text x="50" y={120 + i * 34} fill={i === 1 ? "var(--foreground)" : "var(--muted-foreground)"} fontFamily={bodyFont} fontSize="10">{item}</text>
        </motion.g>
      ))}
      <rect x="28" y="238" width="100" height="1" fill="var(--border)" />
      <text x="30" y="253" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8">BUILT AROUND YOU</text>

      <text x="168" y="87" fill="var(--foreground)" fontFamily={displayFont} fontSize="17" fontWeight="500">Projects, all in one place</text>
      <text x="168" y="106" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="10">A simple view of the work that matters.</text>
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.65 }}
        style={{ transformOrigin: "566px 85px", transformBox: "view-box" }}
      >
        <rect x="528" y="70" width="78" height="29" rx="6" fill="var(--primary)" />
        <text x="567" y="88" textAnchor="middle" fill="var(--primary-foreground)" fontFamily={bodyFont} fontSize="9">New project</text>
      </motion.g>

      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.45 }}
      >
        <rect x="168" y="126" width="250" height="116" rx="9" fill="var(--card)" stroke="var(--border)" />
        <SceneLabel x={184} y={149}>ACTIVE PROJECTS</SceneLabel>
        {["Customer portal", "Sales workspace", "Team knowledge"].map((project, i) => (
          <g key={project}>
            <text x="184" y={174 + i * 25} fill="var(--foreground)" fontFamily={bodyFont} fontSize="9.5">{project}</text>
            <rect x="310" y={166 + i * 25} width="88" height="6" rx="3" fill="var(--accent)" />
            <motion.rect
              x="310"
              y={166 + i * 25}
              width={[58, 72, 44][i] ?? 44}
              height="6"
              rx="3"
              fill="var(--primary-glow)"
              fillOpacity="0.8"
              initial={{ scaleX: reducedMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.8 + i * 0.15 }}
              style={{ transformOrigin: "310px 169px", transformBox: "view-box" }}
            />
          </g>
        ))}
      </motion.g>

      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.65 }}
      >
        <rect x="436" y="126" width="170" height="116" rx="9" fill="var(--card)" stroke="var(--border)" />
        <SceneLabel x={452} y={149}>ACTIVITY</SceneLabel>
        {[174, 198, 222].map((y) => <path key={y} d={`M452 ${y} H590`} stroke="var(--border)" strokeWidth="0.6" />)}
        <motion.path
          data-testid="software-chart"
          d="M452 215 L474 203 L496 209 L520 184 L542 192 L566 169 L590 178"
          fill="none"
          stroke="var(--lavender)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, delay: reducedMotion ? 0 : 0.9 }}
        />
        <motion.circle
          cx="590"
          cy="178"
          r="4"
          fill="var(--primary-glow)"
          animate={{ opacity: reducedMotion ? 1 : [0.45, 1, 0.45] }}
          transition={{ duration: reducedMotion ? 0 : 2.2, repeat: reducedMotion ? 0 : Infinity }}
        />
      </motion.g>

      <motion.g
        data-testid="software-cursor"
        animate={reducedMotion ? { x: 0, y: 0 } : { x: [0, 20, 20, 0], y: [0, -34, -34, 0], scale: [1, 1, 0.86, 1] }}
        transition={{ duration: reducedMotion ? 0 : 5, repeat: reducedMotion ? 0 : Infinity, repeatDelay: 1, times: [0, 0.45, 0.62, 1] }}
      >
        <MousePointer2 x="548" y="126" width="18" height="18" color="var(--foreground)" fill="var(--background)" strokeWidth="1.4" />
      </motion.g>
    </Scene>
  );
}

function AutomationGraphic() {
  const reducedMotion = useReducedMotion();

  return (
    <Scene
      caption="trigger → decision → approval and notification → complete"
      label="Workflow automation illustration: a new request branches through approval and team notification before completion"
    >
      <SceneLabel x={18} y={39}>AUTOMATED FLOW</SceneLabel>
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <rect x="16" y="104" width="144" height="72" rx="11" fill="var(--surface)" stroke="var(--border)" />
        <rect x="30" y="120" width="38" height="38" rx="9" fill="var(--accent)" />
        <Zap x="40" y="130" width="18" height="18" color="var(--lavender)" strokeWidth="1.5" />
        <text x="80" y="132" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8">TRIGGER</text>
        <text x="80" y="151" fill="var(--foreground)" fontFamily={displayFont} fontSize="12">New request</text>
      </motion.g>

      <FlowPath d="M160 140 H218" reducedMotion={reducedMotion} delay={0.25} testId="automation-trigger-path" />
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.35 }}
        style={{ transformOrigin: "270px 140px", transformBox: "view-box" }}
      >
        <rect x="222" y="92" width="96" height="96" rx="16" fill="var(--accent)" stroke="var(--primary-glow)" transform="rotate(45 270 140)" />
        <GitBranch x="254" y="116" width="32" height="32" color="var(--foreground)" strokeWidth="1.3" />
        <text x="270" y="166" textAnchor="middle" fill="var(--foreground)" fontFamily={displayFont} fontSize="11">Decide</text>
      </motion.g>
      <SceneLabel x={235} y={218}>YOUR RULES</SceneLabel>

      <FlowPath d="M312 116 C350 116 340 78 382 78" reducedMotion={reducedMotion} delay={0.65} />
      <FlowPath d="M312 164 C350 164 340 204 382 204" reducedMotion={reducedMotion} delay={0.85} />

      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.6 }}
      >
        <rect x="384" y="42" width="148" height="72" rx="10" fill="var(--surface)" stroke="var(--border)" />
        <UserCheck x="400" y="60" width="25" height="25" color="var(--lavender)" strokeWidth="1.4" />
        <text x="438" y="67" fill="var(--foreground)" fontFamily={displayFont} fontSize="12">Approve</text>
        <text x="438" y="85" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">The right person</text>
        <text x="438" y="98" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">signs off</text>
        <motion.circle
          cx="512"
          cy="55"
          r="5"
          fill="var(--primary-glow)"
          animate={{ opacity: reducedMotion ? 1 : [0.35, 1, 0.35] }}
          transition={{ duration: reducedMotion ? 0 : 2, repeat: reducedMotion ? 0 : Infinity }}
        />
      </motion.g>

      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.8 }}
      >
        <rect x="384" y="168" width="148" height="72" rx="10" fill="var(--surface)" stroke="var(--border)" />
        <Bell x="400" y="187" width="25" height="25" color="var(--lavender)" strokeWidth="1.4" />
        <text x="438" y="193" fill="var(--foreground)" fontFamily={displayFont} fontSize="12">Notify</text>
        <text x="438" y="211" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">Everyone knows</text>
        <text x="438" y="224" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">what is next</text>
        <motion.g
          animate={{ opacity: reducedMotion ? 1 : [0.35, 1, 0.35] }}
          transition={{ duration: reducedMotion ? 0 : 2.2, repeat: reducedMotion ? 0 : Infinity }}
        >
          <Send x="505" y="181" width="14" height="14" color="var(--primary-glow)" />
        </motion.g>
      </motion.g>

      <FlowPath d="M532 78 C568 78 550 122 572 130" reducedMotion={reducedMotion} delay={1.1} />
      <FlowPath d="M532 204 C568 204 550 158 572 150" reducedMotion={reducedMotion} delay={1.25} />
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 1.1 }}
        style={{ transformOrigin: "596px 140px", transformBox: "view-box" }}
      >
        <circle cx="596" cy="140" r="35" fill="var(--card)" stroke="var(--primary-glow)" />
        <CheckCircle2 x="582" y="116" width="28" height="28" color="var(--lavender)" strokeWidth="1.4" />
        <text x="596" y="161" textAnchor="middle" fill="var(--foreground)" fontFamily={displayFont} fontSize="11">Done</text>
      </motion.g>
    </Scene>
  );
}

function EmbeddedTalentGraphic() {
  const reducedMotion = useReducedMotion();
  const team = [
    { initials: "YL", role: "Your lead", y: 88 },
    { initials: "OP", role: "Operations", y: 140 },
    { initials: "PD", role: "Product", y: 192 },
  ];

  return (
    <Scene
      caption="your team + a Raptor engineer → one shared roadmap"
      label="Embedded AI talent illustration: a Raptor Labs engineer joins your team and a task moves across a shared roadmap"
    >
      <rect x="14" y="30" width="184" height="220" rx="12" fill="var(--surface)" stroke="var(--border)" />
      <SceneLabel x={32} y={56}>YOUR TEAM</SceneLabel>
      {team.map(({ initials, role, y }, i) => (
        <motion.g
          key={role}
          initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.12 + i * 0.13 }}
        >
          <circle cx="48" cy={y} r="17" fill="var(--accent)" stroke="var(--border)" />
          <text x="48" y={y + 4} textAnchor="middle" fill="var(--lavender)" fontFamily={monoFont} fontSize="9">{initials}</text>
          <text x="78" y={y - 2} fill="var(--foreground)" fontFamily={displayFont} fontSize="12">{role}</text>
          <text x="78" y={y + 14} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="8.5">Shared goals and context</text>
        </motion.g>
      ))}
      <Users x="164" y="40" width="16" height="16" color="var(--lavender)" strokeWidth="1.4" />

      <FlowPath d="M198 140 H242" reducedMotion={reducedMotion} delay={0.35} />
      <circle cx="284" cy="140" r="38" fill="var(--card)" stroke="var(--primary-glow)" />
      <image href={raptorMark} x="262" y="118" width="44" height="44" />
      <motion.g
        data-testid="talent-orbit"
        animate={{ rotate: reducedMotion ? 0 : 360 }}
        transition={{ duration: reducedMotion ? 0 : 9, repeat: reducedMotion ? 0 : Infinity, ease: "linear" }}
        style={{ transformOrigin: "284px 140px", transformBox: "view-box" }}
      >
        <path d="M284 92 A48 48 0 1 1 237 140" fill="none" stroke="var(--lavender)" strokeOpacity="0.65" />
        <path d="M232 146 L237 138 L243 146" fill="none" stroke="var(--lavender)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <SceneLabel x={234} y={216}>RAPTOR ENGINEER</SceneLabel>
      <FlowPath d="M334 140 H374" reducedMotion={reducedMotion} delay={0.65} testId="talent-roadmap-path" />

      <rect x="376" y="30" width="250" height="220" rx="12" fill="var(--surface)" stroke="var(--border)" />
      <SceneLabel x={394} y={56}>SHARED ROADMAP</SceneLabel>
      <Code2 x="592" y="40" width="16" height="16" color="var(--lavender)" strokeWidth="1.4" />
      {["BUILD", "REVIEW", "SHIP"].map((label, i) => (
        <text key={label} x={397 + i * 75} y="83" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8" letterSpacing="0.8">{label}</text>
      ))}
      <path d="M396 94 H606" stroke="var(--border)" strokeDasharray="2 5" />
      <motion.g
        data-testid="talent-task"
        initial={{ x: reducedMotion ? 150 : 0, opacity: reducedMotion ? 1 : 0 }}
        animate={reducedMotion ? { x: 150, opacity: 1 } : { x: [0, 75, 150], opacity: [0, 1, 1] }}
        transition={{ duration: reducedMotion ? 0 : 6, times: [0, 0.48, 1], repeat: reducedMotion ? 0 : Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
      >
        <rect x="394" y="105" width="68" height="48" rx="7" fill="var(--accent)" stroke="var(--primary-glow)" strokeOpacity="0.65" />
        <Braces x="403" y="114" width="13" height="13" color="var(--lavender)" strokeWidth="1.4" />
        <text x="403" y="141" fill="var(--foreground)" fontFamily={bodyFont} fontSize="8.5">Next feature</text>
      </motion.g>
      <path d="M394 169 H608" stroke="var(--border)" />
      {["Pair with your team", "Ship in every sprint", "Transfer the know-how"].map((item, i) => (
        <motion.g
          key={item}
          initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.8 + i * 0.15 }}
        >
          <Check x="396" y={184 + i * 21} width="12" height="12" color="var(--primary-glow)" />
          <text x="418" y={194 + i * 21} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="9.5">{item}</text>
          <ArrowRight x="586" y={183 + i * 21} width="12" height="12" color="var(--muted-foreground)" strokeWidth="1.2" />
        </motion.g>
      ))}
    </Scene>
  );
}

function IntegrationGraphic() {
  const reducedMotion = useReducedMotion();
  const sources = [
    { label: "CRM", detail: "Customer relationships", Icon: Building2, y: 48 },
    { label: "Billing", detail: "Payments and invoices", Icon: CreditCard, y: 116 },
    { label: "Email", detail: "Team communication", Icon: Mail, y: 184 },
    { label: "ERP", detail: "Operations and resources", Icon: Database, y: 252 },
  ];
  return (
    <div className="py-2">
      <div role="region" aria-label="Connected systems illustration" tabIndex={0} className="overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-ring">
        <svg viewBox="0 0 640 300" role="img" aria-label="CRM, Billing, Email and ERP connect through Raptor Labs to an illustrative analytics view" className="h-auto w-full min-w-[560px]">
          {sources.map(({ label, detail, Icon, y }, i) => (
            <g key={label}>
              <rect x="8" y={y - 22} width="44" height="44" rx="10" fill="var(--surface)" stroke="var(--border)" />
              <Icon x="20" y={y - 10} width="20" height="20" color="var(--lavender)" strokeWidth="1.5" />
              <text x="64" y={y - 3} fill="var(--foreground)" fontFamily={displayFont} fontSize="14" fontWeight="500">{label}</text>
              <text x="64" y={y + 14} fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="10">{detail}</text>
              <motion.path d={`M198 ${y} C236 ${y} 240 150 267 150`} fill="none" stroke="var(--lavender)" strokeOpacity="0.35" strokeWidth="1" initial={{ pathLength: reducedMotion ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : i * 0.12 }} />
            </g>
          ))}
          <motion.path d="M333 150 C365 150 363 150 396 150" fill="none" stroke="var(--lavender)" strokeWidth="1" strokeOpacity="0.6" initial={{ pathLength: reducedMotion ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.5 }} />
          <path d="M389 146 L396 150 L389 154" fill="none" stroke="var(--lavender)" strokeWidth="1" />
          <circle cx="300" cy="150" r="33" fill="var(--card)" stroke="var(--primary-glow)" strokeWidth="1" />
          <image href={raptorMark} x="275" y="125" width="50" height="50" />
          <motion.g data-testid="integration-orbit" animate={{ rotate: reducedMotion ? 0 : 360 }} transition={reducedMotion ? { duration: 0 } : { duration: 8, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "300px 150px", transformBox: "view-box" }}>
            <path d="M300 107 A43 43 0 1 1 257 150" fill="none" stroke="var(--lavender)" strokeWidth="1" strokeOpacity="0.7" />
            <path d="M253 155 L257 148 L262 155" fill="none" stroke="var(--lavender)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
          <rect x="398" y="24" width="234" height="252" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <text x="416" y="51" fill="var(--foreground)" fontFamily={displayFont} fontSize="15" fontWeight="500">Connected insights</text>
          <text x="416" y="70" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="10">Illustrative analytics</text>
          <path d="M398 85 H632" stroke="var(--border)" />
          <text x="416" y="106" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="10">Workflow activity</text>
          {[124, 145, 166].map((y) => <path key={y} d={`M416 ${y} H614`} stroke="var(--border)" strokeWidth="0.6" />)}
          <motion.path data-testid="integration-chart" d="M416 161 L444 152 L472 156 L500 133 L528 141 L556 121 L584 126 L614 114" fill="none" stroke="var(--lavender)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: reducedMotion ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reducedMotion ? 0 : 1.1, delay: reducedMotion ? 0 : 0.8 }} />
          <text x="416" y="182" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8">MON</text>
          <text x="500" y="182" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8">WED</text>
          <text x="600" y="182" fill="var(--muted-foreground)" fontFamily={monoFont} fontSize="8">FRI</text>
          <path d="M416 198 H614" stroke="var(--border)" />
          <text x="416" y="220" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="10">Revenue trend</text>
          {[14, 22, 18, 31, 27, 38, 34, 44].map((height, i) => (
            <motion.rect key={i} x={520 + i * 12} y={254 - height} width="7" height={height} rx="2" fill="var(--primary-glow)" fillOpacity="0.65" initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 1 + i * 0.06 }} />
          ))}
          <text x="416" y="240" fill="var(--muted-foreground)" fontFamily={bodyFont} fontSize="9">One shared view</text>
        </svg>
      </div>
      <p className="mt-3 font-mono type-caption text-lavender">Your tools → one connected view</p>
      <p className="mt-1 type-caption text-muted-foreground">Illustration only, not client results.</p>
    </div>
  );
}

export function ServiceGraphic({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <AIWorkflowGraphic />;
    case 1:
      return <SkillCreationGraphic />;
    case 2:
      return <CustomSoftwareGraphic />;
    case 3:
      return <IntegrationGraphic />;
    case 4:
      return <AutomationGraphic />;
    default:
      return <EmbeddedTalentGraphic />;
  }
}
