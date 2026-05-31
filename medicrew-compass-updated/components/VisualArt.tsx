"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Camera,
  Check,
  Compass,
  HeartPulse,
  Leaf,
  MapPin,
  MessageCircle,
  Search,
  Store,
  Tablet,
  Waypoints
} from "lucide-react";

type VisualKind =
  | "cover"
  | "map"
  | "identity"
  | "offerings"
  | "customers"
  | "trust"
  | "doctors"
  | "stock"
  | "operations"
  | "content"
  | "discovery"
  | "alternatives"
  | "faridabad"
  | "possibilities"
  | "final";

const kindIcon: Record<VisualKind, typeof Compass> = {
  cover: Leaf,
  map: MapPin,
  identity: Store,
  offerings: HeartPulse,
  customers: Leaf,
  trust: BookOpen,
  doctors: HeartPulse,
  stock: Store,
  operations: MessageCircle,
  content: Camera,
  discovery: Search,
  alternatives: Waypoints,
  faridabad: MapPin,
  possibilities: Compass,
  final: BookOpen
};

const captions: Record<VisualKind, string> = {
  cover: "A calm clinic-store atmosphere",
  map: "Kalkaji, Faridabad and the current footprint",
  identity: "Store, clinic and brand identity",
  offerings: "Medicines, consultations and services",
  customers: "Neighbourhood needs and repeat trust",
  trust: "What brings people back",
  doctors: "Consultations and clinical connections",
  stock: "Availability, sourcing and shelves",
  operations: "Daily counter rhythm",
  content: "Public content and trust signals",
  discovery: "Local discovery paths",
  alternatives: "Choices customers compare",
  faridabad: "A new presence taking shape",
  possibilities: "Directions worth exploring",
  final: "A completed reflection to share"
};

export default function VisualArt({ kind, index }: { kind: VisualKind; index: number }) {
  const Icon = kindIcon[kind];

  return (
    <div className="relative h-full min-h-full overflow-hidden bg-forest">
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
        style={{
          backgroundSize: "180% 180%",
          backgroundImage:
            "radial-gradient(circle at 22% 18%, rgba(247,243,236,.32), transparent 22rem), radial-gradient(circle at 82% 22%, rgba(201,139,112,.30), transparent 24rem), linear-gradient(135deg, #153D32 0%, #305E4C 45%, #90A99B 100%)"
        }}
      />
      <div className="grain" />
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [-2, 1.5, -2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-16 top-10 h-60 w-60 rounded-full border border-ivory/22"
      />
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 right-8 h-72 w-72 rounded-full border border-clay/28"
      />
      <div className="absolute inset-x-8 top-8 flex items-center justify-between text-ivory/75">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
          <Icon className="h-4 w-4" aria-hidden="true" />
          Compass
        </div>
        <span className="font-serifDisplay text-3xl font-semibold opacity-70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <Scene kind={kind} />
      <div className="absolute inset-x-8 bottom-8">
        <p className="max-w-sm font-serifDisplay text-4xl font-semibold leading-tight text-ivory md:text-5xl">
          {captions[kind]}
        </p>
      </div>
    </div>
  );
}

function Scene({ kind }: { kind: VisualKind }) {
  if (kind === "map" || kind === "discovery" || kind === "faridabad" || kind === "alternatives") {
    return <MapScene kind={kind} />;
  }

  if (kind === "offerings" || kind === "stock") return <ShelfScene dense={kind === "stock"} />;
  if (kind === "operations" || kind === "trust" || kind === "final") return <DeskScene kind={kind} />;
  if (kind === "content") return <ContentScene />;
  if (kind === "doctors") return <ConsultScene />;
  if (kind === "possibilities") return <CompassScene />;
  if (kind === "customers") return <NeighbourScene />;
  return <StorefrontScene cover={kind === "cover"} />;
}

function StorefrontScene({ cover }: { cover?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-72 w-72 rounded-[42px] border border-white/28 bg-ivory/12 p-8 backdrop-blur-sm md:h-96 md:w-96"
      >
        <div className="absolute left-8 right-8 top-16 h-16 rounded-t-[34px] bg-clay/55" />
        <div className="absolute left-12 right-12 top-28 h-40 rounded-b-3xl border border-white/25 bg-ivory/16" />
        <div className="absolute left-1/2 top-36 h-28 w-px -translate-x-1/2 bg-white/25" />
        <div className="absolute bottom-10 left-16 right-16 h-5 rounded-full bg-forest/22" />
        <BotanicalLine className="absolute -right-7 bottom-12 h-40 w-24 text-eucalyptus/72" />
        {cover && (
          <div className="absolute left-10 top-10 grid grid-cols-3 gap-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <span
                key={item}
                className="h-10 w-6 rounded-t-full border border-white/20 bg-white/18"
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function ShelfScene({ dense }: { dense?: boolean }) {
  const bottles = Array.from({ length: dense ? 26 : 18 });
  return (
    <div className="absolute inset-0 flex items-center justify-center px-10">
      <motion.div
        animate={{ x: [0, 8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[26rem] w-full max-w-lg rounded-[36px] border border-white/24 bg-ivory/12 p-8 backdrop-blur-sm"
      >
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="absolute left-8 right-8" style={{ top: `${72 + row * 76}px` }}>
            <div className="mb-3 h-px bg-white/30" />
            <div className="flex items-end gap-3">
              {bottles.slice(row * 6, row * 6 + 6).map((_, item) => (
                <span
                  key={item}
                  className={`block rounded-t-full border border-white/22 ${
                    item % 3 === 0 ? "h-12 w-7 bg-clay/42" : "h-9 w-6 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="absolute bottom-8 right-8 h-28 w-28 rounded-3xl border border-white/24 bg-forest/24">
          <Tablet className="m-7 h-14 w-14 text-ivory/55" aria-hidden="true" />
        </div>
      </motion.div>
    </div>
  );
}

function MapScene({ kind }: { kind: VisualKind }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.svg
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 520 520"
        className="h-[31rem] w-[31rem] max-w-[86vw] text-ivory/80"
        fill="none"
      >
        <path
          d="M60 130 C160 56 245 196 358 105 C428 49 466 128 430 196 C382 288 246 214 190 318 C137 416 296 458 420 380"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="8 14"
        />
        <path
          d="M90 360 C152 282 202 388 270 306 C318 248 392 258 444 312"
          stroke="rgba(201,139,112,.86)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {[120, 270, 410].map((x, item) => (
          <g key={x} transform={`translate(${x} ${item === 0 ? 140 : item === 1 ? 308 : 376})`}>
            <circle r="28" fill="rgba(247,243,236,.16)" stroke="rgba(247,243,236,.42)" />
            <circle r="7" fill={item === 1 ? "#C98B70" : "#F7F3EC"} />
          </g>
        ))}
        {kind === "discovery" && (
          <g transform="translate(335 155)">
            <circle r="56" fill="rgba(247,243,236,.12)" stroke="rgba(247,243,236,.28)" />
            <circle r="24" stroke="rgba(247,243,236,.82)" strokeWidth="8" />
            <path d="M18 18 L42 42" stroke="rgba(247,243,236,.82)" strokeWidth="8" />
          </g>
        )}
        {kind === "faridabad" && (
          <g transform="translate(198 184)">
            <rect x="0" y="0" width="124" height="150" rx="18" fill="rgba(247,243,236,.14)" />
            <path d="M30 150 V48 H94 V150" stroke="rgba(247,243,236,.74)" strokeWidth="4" />
            <path d="M62 48 V150" stroke="rgba(201,139,112,.74)" strokeWidth="4" />
          </g>
        )}
      </motion.svg>
    </div>
  );
}

function DeskScene({ kind }: { kind: VisualKind }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-10">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-80 w-full max-w-lg rounded-[36px] border border-white/24 bg-white/12 p-8 backdrop-blur-sm"
      >
        <div className="absolute bottom-16 left-8 right-8 h-24 rounded-[28px] bg-forest/26" />
        <div className="absolute bottom-28 left-12 h-40 w-36 rotate-[-5deg] rounded-2xl border border-white/30 bg-ivory/22">
          <div className="mx-5 mt-9 space-y-3">
            <div className="h-2 rounded-full bg-white/42" />
            <div className="h-2 w-3/4 rounded-full bg-white/32" />
            <div className="h-2 w-1/2 rounded-full bg-clay/60" />
          </div>
        </div>
        <div className="absolute bottom-28 right-16 h-36 w-48 rounded-3xl border border-white/24 bg-ivory/14">
          {kind === "operations" ? (
            <MessageCircle className="m-12 h-12 w-12 text-ivory/60" aria-hidden="true" />
          ) : (
            <BookOpen className="m-12 h-12 w-12 text-ivory/60" aria-hidden="true" />
          )}
        </div>
        {kind === "final" && (
          <div className="absolute right-10 top-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-clay/38">
            <Check className="h-9 w-9 text-ivory" aria-hidden="true" />
          </div>
        )}
      </motion.div>
    </div>
  );
}

function ConsultScene() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[25rem] w-[25rem] max-w-[84vw] rounded-[40px] border border-white/24 bg-white/12 backdrop-blur-sm"
      >
        <div className="absolute left-14 right-14 top-16 h-24 rounded-3xl border border-white/24 bg-ivory/12" />
        <div className="absolute bottom-24 left-20 h-24 w-24 rounded-t-[40px] border border-white/24 bg-clay/32" />
        <div className="absolute bottom-24 right-20 h-24 w-24 rounded-t-[40px] border border-white/24 bg-ivory/18" />
        <div className="absolute bottom-20 left-12 right-12 h-5 rounded-full bg-ivory/28" />
        <HeartPulse className="absolute left-1/2 top-24 h-12 w-12 -translate-x-1/2 text-ivory/58" />
      </motion.div>
    </div>
  );
}

function ContentScene() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ rotate: [-1, 1.5, -1], y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[26rem] w-64 rounded-[38px] border border-white/32 bg-ivory/15 p-5 backdrop-blur-sm"
      >
        <div className="mx-auto mb-5 h-2 w-16 rounded-full bg-white/36" />
        <div className="space-y-4">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-3xl border border-white/16 bg-white/14 p-4">
              <div className="mb-4 h-24 rounded-2xl bg-forest/24" />
              <div className="h-2 rounded-full bg-white/44" />
              <div className="mt-2 h-2 w-2/3 rounded-full bg-white/28" />
            </div>
          ))}
        </div>
        <Camera className="absolute -right-14 top-20 h-12 w-12 text-clay/75" />
      </motion.div>
    </div>
  );
}

function CompassScene() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ rotate: [0, 6, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-[25rem] w-[25rem] max-w-[84vw] items-center justify-center rounded-full border border-white/28 bg-white/10"
      >
        <div className="absolute h-72 w-72 rounded-full border border-white/20" />
        <div className="absolute h-48 w-48 rounded-full border border-clay/38" />
        <Compass className="h-32 w-32 text-ivory/74" strokeWidth={1.2} />
      </motion.div>
    </div>
  );
}

function NeighbourScene() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[25rem] w-[25rem] max-w-[84vw] rounded-[42px] border border-white/24 bg-white/12"
      >
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="absolute h-24 w-24 rounded-[34px] border border-white/22 bg-ivory/14"
            style={{
              left: `${58 + (item % 2) * 150}px`,
              top: `${70 + Math.floor(item / 2) * 140}px`
            }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-24 w-36 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-clay/34" />
      </motion.div>
    </div>
  );
}

function BotanicalLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 180" className={className} fill="none">
      <path d="M48 172 C36 122 42 72 58 10" stroke="currentColor" strokeWidth="2" />
      <path d="M47 118 C18 106 12 84 24 72 C44 78 50 96 47 118Z" stroke="currentColor" />
      <path d="M54 83 C76 70 80 49 68 38 C52 46 48 63 54 83Z" stroke="currentColor" />
      <path d="M43 145 C20 139 10 122 17 110 C36 111 45 128 43 145Z" stroke="currentColor" />
    </svg>
  );
}
