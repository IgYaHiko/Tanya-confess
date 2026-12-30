"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Heart,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface LandingProps {
  onOpen: () => void;
}

/* =====================================
   ANIMATED SANTA CLAUS
===================================== */

const SantaClaus = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 180 190"
      className="block w-full h-auto overflow-visible"
      aria-hidden="true"
    >
      {/* Ground shadow */}

      <ellipse
        cx="95"
        cy="183"
        rx="65"
        ry="6"
        fill="#000"
        opacity="0.15"
      />

      {/* Boots */}

      <rect
        x="55"
        y="153"
        width="30"
        height="29"
        rx="8"
        fill="#39252d"
      />

      <rect
        x="105"
        y="153"
        width="30"
        height="29"
        rx="8"
        fill="#39252d"
      />

      {/* Santa's body */}

      <ellipse
        cx="95"
        cy="129"
        rx="48"
        ry="44"
        fill="#a62d46"
      />

      {/* Coat trim */}

      <path
        d="M95 105 V165"
        stroke="#f8efe6"
        strokeWidth="13"
        strokeLinecap="round"
      />

      {/* Coat buttons */}

      {[113, 128].map((y) => (
        <circle
          key={y}
          cx="95"
          cy={y}
          r="3.5"
          fill="#d8b486"
        />
      ))}

      {/* Belt */}

      <rect
        x="49"
        y="140"
        width="92"
        height="14"
        rx="5"
        fill="#39252d"
      />

      {/* Golden belt buckle */}

      <rect
        x="84"
        y="137"
        width="22"
        height="20"
        rx="3"
        fill="#d8b486"
      />

      <rect
        x="90"
        y="142"
        width="10"
        height="10"
        rx="1"
        fill="#39252d"
      />

      {/* Right arm */}

      <path
        d="M134 112 Q158 130 143 149"
        stroke="#a62d46"
        strokeWidth="21"
        fill="none"
        strokeLinecap="round"
      />

      <circle
        cx="143"
        cy="149"
        r="12"
        fill="#f8efe6"
      />

      {/* Animated waving arm */}

      <motion.g
        animate={
          reduceMotion
            ? { rotate: 0 }
            : {
                rotate: [-10, 15, -10],
              }
        }
        transition={{
          duration: 1.6,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "53px 112px",
          transformBox: "view-box",
        }}
      >
        <path
          d="M53 112 Q23 97 20 67"
          stroke="#a62d46"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
        />

        <rect
          x="8"
          y="64"
          width="24"
          height="13"
          rx="5"
          fill="#f8efe6"
        />

        <ellipse
          cx="19"
          cy="59"
          rx="12"
          ry="15"
          fill="#dca0a1"
        />

        <ellipse
          cx="30"
          cy="65"
          rx="6"
          ry="9"
          fill="#dca0a1"
          transform="rotate(25 30 65)"
        />
      </motion.g>

      {/* Animated head */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                rotate: [-2, 2, -2],
              }
        }
        transition={{
          duration: 3,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "95px 100px",
          transformBox: "view-box",
        }}
      >
        {/* Ears */}

        <circle
          cx="55"
          cy="65"
          r="11"
          fill="#eab99e"
        />

        <circle
          cx="135"
          cy="65"
          r="11"
          fill="#eab99e"
        />

        {/* Face */}

        <ellipse
          cx="95"
          cy="65"
          rx="43"
          ry="39"
          fill="#f1c9ae"
        />

        {/* White beard */}

        <path
          d="
            M53 65
            Q45 92 67 109
            Q79 125 95 119
            Q112 125 126 109
            Q145 94 137 65
            Q123 78 95 79
            Q67 78 53 65
          "
          fill="#f8efe6"
        />

        {/* Beard texture */}

        <path
          d="M65 92 Q72 108 82 110"
          stroke="#ded2c8"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M125 92 Q118 108 108 110"
          stroke="#ded2c8"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Eyebrows */}

        <path
          d="M66 50 Q76 42 84 48"
          stroke="#f8efe6"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M106 48 Q114 42 124 50"
          stroke="#f8efe6"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Blinking eyes */}

        <motion.g
          animate={
            reduceMotion
              ? {}
              : {
                  scaleY: [1, 1, 0.08, 1, 1],
                }
          }
          transition={{
            duration: 4,
            times: [0, 0.75, 0.8, 0.85, 1],
            repeat: reduceMotion ? 0 : Infinity,
          }}
          style={{
            transformOrigin: "95px 60px",
            transformBox: "view-box",
          }}
        >
          <ellipse
            cx="77"
            cy="60"
            rx="4"
            ry="6"
            fill="#56363c"
          />

          <ellipse
            cx="113"
            cy="60"
            rx="4"
            ry="6"
            fill="#56363c"
          />

          <circle
            cx="78"
            cy="58"
            r="1.3"
            fill="#ffffff"
          />

          <circle
            cx="114"
            cy="58"
            r="1.3"
            fill="#ffffff"
          />
        </motion.g>

        {/* Blushing cheeks */}

        <ellipse
          cx="65"
          cy="71"
          rx="9"
          ry="5"
          fill="#de9399"
          opacity="0.7"
        />

        <ellipse
          cx="125"
          cy="71"
          rx="9"
          ry="5"
          fill="#de9399"
          opacity="0.7"
        />

        {/* Nose */}

        <ellipse
          cx="95"
          cy="70"
          rx="9"
          ry="7"
          fill="#d99991"
        />

        {/* Moustache */}

        <path
          d="M95 77 Q75 67 69 84 Q85 92 95 81"
          fill="#ffffff"
        />

        <path
          d="M95 77 Q115 67 121 84 Q105 92 95 81"
          fill="#ffffff"
        />

        {/* Happy smile */}

        <path
          d="M84 91 Q95 104 106 91"
          stroke="#722f37"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Christmas hat */}

        <path
          d="
            M53 37
            Q56 4 91 5
            Q133 -1 151 36
            Q127 18 128 40
            Z
          "
          fill="#a62d46"
        />

        {/* Hat reflection */}

        <path
          d="M66 25 Q87 6 110 14"
          stroke="#df7583"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* Hat trim */}

        <rect
          x="48"
          y="30"
          width="94"
          height="18"
          rx="9"
          fill="#f8efe6"
        />

        {/* Hat pom-pom */}

        <motion.circle
          cx="151"
          cy="36"
          r="11"
          fill="#f8efe6"
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, -2, 0],
                }
          }
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
          }}
        />
      </motion.g>
    </motion.svg>
  );
};

/* =====================================
   ANIMATED SNOWMAN
===================================== */

const Snowman = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 180 190"
      aria-hidden="true"
      className="block w-full h-auto overflow-visible"
    >
      {/* Ground snow */}

      <ellipse
        cx="90"
        cy="183"
        rx="72"
        ry="7"
        fill="#f8efe6"
        opacity="0.15"
      />

      {/* Left twig arm */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                rotate: [-5, 8, -5],
              }
        }
        transition={{
          duration: 3,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "46px 126px",
          transformBox: "view-box",
        }}
      >
        <path
          d="M46 126 L12 94 L4 75 M12 94 L28 82"
          fill="none"
          stroke="#9d7755"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Right twig arm */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                rotate: [0, -10, 0],
              }
        }
        transition={{
          duration: 2.5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "135px 125px",
          transformBox: "view-box",
        }}
      >
        <path
          d="M135 125 L163 90 L174 73 M163 90 L149 79"
          stroke="#9d7755"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </motion.g>

      {/* Snow body */}

      <ellipse
        cx="90"
        cy="137"
        rx="53"
        ry="45"
        fill="#e5dcd7"
      />

      <ellipse
        cx="81"
        cy="131"
        rx="42"
        ry="38"
        fill="#f8efe6"
      />

      {/* Head */}

      <circle
        cx="90"
        cy="71"
        r="41"
        fill="#f8efe6"
      />

      {/* Soft shadow */}

      <path
        d="M121 46 Q147 80 113 104"
        stroke="#e5dcd7"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Animated eyes */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                scaleY: [1, 1, 0.05, 1, 1],
              }
        }
        transition={{
          duration: 4.5,
          times: [0, 0.75, 0.8, 0.85, 1],
          repeat: reduceMotion ? 0 : Infinity,
        }}
        style={{
          transformOrigin: "90px 68px",
          transformBox: "view-box",
        }}
      >
        <circle
          cx="76"
          cy="68"
          r="4"
          fill="#39252d"
        />

        <circle
          cx="104"
          cy="68"
          r="4"
          fill="#39252d"
        />
      </motion.g>

      {/* Carrot nose */}

      <path
        d="M89 76 L119 84 L89 87 Z"
        fill="#df9b5c"
      />

      <path
        d="M98 79 L97 84"
        stroke="#b57645"
        strokeWidth="1.5"
      />

      {/* Blushing cheeks */}

      <ellipse
        cx="62"
        cy="81"
        rx="8"
        ry="4"
        fill="#e7b5b8"
      />

      <ellipse
        cx="116"
        cy="78"
        rx="7"
        ry="4"
        fill="#e7b5b8"
      />

      {/* Smile */}

      <path
        d="M76 91 Q90 104 104 91"
        stroke="#56363c"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Vintage hat */}

      <g transform="rotate(-8 90 38)">
        <rect
          x="57"
          y="4"
          width="66"
          height="36"
          rx="5"
          fill="#39252d"
        />

        <rect
          x="57"
          y="26"
          width="66"
          height="10"
          fill="#a62d46"
        />

        <rect
          x="44"
          y="35"
          width="92"
          height="12"
          rx="5"
          fill="#39252d"
        />

        <rect
          x="100"
          y="27"
          width="12"
          height="8"
          rx="2"
          fill="#d8b486"
        />
      </g>

      {/* Burgundy scarf */}

      <path
        d="M53 103 Q90 117 127 103"
        stroke="#a62d46"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />

      {/* Animated scarf end */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                rotate: [-3, 6, -3],
              }
        }
        transition={{
          duration: 2.5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "115px 110px",
          transformBox: "view-box",
        }}
      >
        <rect
          x="108"
          y="106"
          width="21"
          height="47"
          rx="4"
          fill="#a62d46"
        />

        <path
          d="M108 124 H129 M108 139 H129"
          stroke="#d8b486"
          strokeWidth="3"
          opacity="0.7"
        />

        {[111, 116, 121, 126].map((x) => (
          <path
            key={x}
            d={`M${x} 150 V158`}
            stroke="#a62d46"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </motion.g>

      {/* Coat buttons */}

      {[126, 145, 164].map((y) => (
        <circle
          key={y}
          cx="87"
          cy={y}
          r="4"
          fill="#722f37"
        />
      ))}
    </motion.svg>
  );
};

/* =====================================
   CHRISTMAS GIFT BOXES
===================================== */

const ChristmasGifts = () => {
  return (
    <svg
      viewBox="0 0 120 85"
      className="block w-full h-auto"
      aria-hidden="true"
    >
      {/* Small gift */}

      <rect
        x="5"
        y="43"
        width="45"
        height="39"
        rx="3"
        fill="#722f37"
      />

      <rect
        x="2"
        y="39"
        width="51"
        height="10"
        rx="2"
        fill="#a62d46"
      />

      <rect
        x="24"
        y="39"
        width="7"
        height="43"
        fill="#d8b486"
      />

      <path
        d="M27 39 C3 30 18 15 27 39 C49 17 52 34 27 39"
        fill="none"
        stroke="#d8b486"
        strokeWidth="3"
      />

      {/* Large gift */}

      <rect
        x="52"
        y="29"
        width="62"
        height="53"
        rx="4"
        fill="#e7b5b8"
      />

      <rect
        x="48"
        y="24"
        width="70"
        height="13"
        rx="3"
        fill="#f5d5d6"
      />

      <rect
        x="78"
        y="24"
        width="10"
        height="58"
        fill="#a62d46"
      />

      <path
        d="M83 25 C49 14 69 -5 83 25 C114 -4 118 18 83 25"
        stroke="#a62d46"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      <circle
        cx="83"
        cy="25"
        r="5"
        fill="#a62d46"
      />
    </svg>
  );
};

/* =====================================
   TORN PAPER LETTER
===================================== */

const TornNote = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        rotate: reduceMotion ? -6 : -14,
        y: reduceMotion ? 0 : -15,
      }}
      animate={{
        opacity: 1,
        rotate: -6,
        y: 0,
      }}
      transition={{
        delay: reduceMotion ? 0 : 0.6,
        duration: reduceMotion ? 0 : 1,
      }}
      className="relative w-full"
    >
      {/* Torn paper */}

      <div
        className="relative px-3 py-3 md:px-5 md:py-5 text-center bg-[#f5e6d0]"
        style={{
          clipPath: `
            polygon(
              0 4%, 8% 0, 18% 3%,
              30% 0, 42% 4%, 53% 1%,
              65% 3%, 78% 0, 90% 4%,
              100% 0, 98% 16%, 100% 29%,
              97% 42%, 100% 58%, 97% 73%,
              100% 86%, 96% 100%, 83% 96%,
              70% 100%, 57% 96%, 45% 100%,
              31% 97%, 18% 100%, 7% 96%,
              0 100%, 3% 82%, 0 68%,
              3% 52%, 0 38%, 3% 22%
            )
          `,
        }}
      >
        {/* Decorative paper border */}

        <div className="absolute inset-2 border border-[#9d7755]/20 pointer-events-none" />

        <p className="font-body text-[8px] md:text-[9px] tracking-[0.22em] text-[#97725d]">
          A LITTLE REQUEST
        </p>

        <p className="font-handwriting text-[clamp(1.15rem,3.5dvh,1.8rem)] text-[#722f37] leading-tight mt-2">
          Please, Taanu,
        </p>

        <p className="font-handwriting text-[clamp(0.95rem,2.8dvh,1.4rem)] leading-snug text-[#56363c] mt-1">
          stay till the end.
          <br />
          Go through it all.
        </p>

        <Heart
          size={14}
          strokeWidth={1.5}
          className="mx-auto text-[#a62d46] mt-2"
        />
      </div>

      {/* Vintage tape */}

      <div className="absolute -top-2 left-1/2 -translate-x-1/2 rotate-[5deg] w-12 md:w-16 h-4 md:h-5 bg-[#e6cb98]/70 border border-[#d8b486]/30 shadow-sm" />
    </motion.div>
  );
};

/* =====================================
   VINTAGE ENVELOPE
===================================== */

const VintageEnvelope = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 260 170"
      className="block w-full h-auto overflow-visible drop-shadow-xl"
      aria-hidden="true"
      animate={
        reduceMotion
          ? {}
          : {
              y: [0, -7, 0],
            }
      }
      transition={{
        duration: 3,
        repeat: reduceMotion ? 0 : Infinity,
        ease: "easeInOut",
      }}
    >
      <defs>
        <linearGradient
          id="landing-envelope-paper"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#fff0da"
          />

          <stop
            offset="100%"
            stopColor="#d9b98f"
          />
        </linearGradient>

        <radialGradient id="landing-envelope-seal">
          <stop
            offset="0%"
            stopColor="#b8465b"
          />

          <stop
            offset="100%"
            stopColor="#722f37"
          />
        </radialGradient>
      </defs>

      {/* Envelope body */}

      <rect
        x="7"
        y="8"
        width="246"
        height="154"
        rx="6"
        fill="url(#landing-envelope-paper)"
        stroke="#c9a66b"
        strokeWidth="1.5"
      />

      {/* Bottom fold */}

      <path
        d="M8 161 L130 70 L252 161"
        fill="#eddbbe"
        stroke="#c9a66b"
        strokeWidth="1"
      />

      {/* Side folds */}

      <path
        d="M8 9 L105 85 L8 161 Z"
        fill="#f5e6d0"
        stroke="#c9a66b"
        strokeWidth="1"
      />

      <path
        d="M252 9 L155 85 L252 161 Z"
        fill="#f5e6d0"
        stroke="#c9a66b"
        strokeWidth="1"
      />

      {/* Envelope flap */}

      <path
        d="M8 9 L130 104 L252 9 Z"
        fill="#e9d0ac"
        stroke="#c9a66b"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Decorative envelope line */}

      <path
        d="M19 14 L130 96 L241 14"
        fill="none"
        stroke="#b68e60"
        strokeWidth="0.6"
        opacity="0.65"
      />

      {/* Wax seal */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.05, 1],
              }
        }
        transition={{
          duration: 2.5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "130px 103px",
          transformBox: "view-box",
        }}
      >
        <circle
          cx="130"
          cy="103"
          r="23"
          fill="url(#landing-envelope-seal)"
        />

        <circle
          cx="130"
          cy="103"
          r="18"
          stroke="#d07886"
          strokeWidth="1.2"
          fill="none"
          opacity="0.7"
        />

        <path
          d="
            M130 115
            C121 108 112 100 120 94
            C124 91 128 94 130 97
            C132 94 136 91 140 94
            C148 100 139 108 130 115
          "
          fill="#e7b5b8"
        />
      </motion.g>
    </motion.svg>
  );
};

/* =====================================
   DECORATIVE GOLDEN STARS
===================================== */

const FestiveStars = () => {
  const reduceMotion = useReducedMotion();

  const stars = [
    { top: "25%", left: "12%", size: 17 },
    { top: "24%", left: "85%", size: 14 },
    { top: "43%", left: "17%", size: 12 },
    { top: "48%", left: "84%", size: 19 },
    { top: "70%", left: "18%", size: 13 },
    { top: "77%", left: "79%", size: 12 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map((star, index) => (
        <motion.div
          key={index}
          className="absolute text-accent"
          style={{
            top: star.top,
            left: star.left,
          }}
          animate={
            reduceMotion
              ? { opacity: 0.5 }
              : {
                  opacity: [0.15, 0.8, 0.15],
                  scale: [0.85, 1.15, 0.85],
                }
          }
          transition={{
            duration: 2.8,
            delay: index * 0.4,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles
            size={star.size}
            strokeWidth={1.2}
          />
        </motion.div>
      ))}
    </div>
  );
};

/* =====================================
   MAIN FULL-SCREEN LANDING
===================================== */

export default function Landing({
  onOpen,
}: LandingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative z-10 w-full h-dvh max-h-dvh overflow-hidden isolate"
      style={{
        overscrollBehavior: "none",
      }}
    >
      {/* =====================================
          SOFT FESTIVE BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[70vw] max-w-[600px] aspect-square bg-primary/10 rounded-full blur-3xl" />

        <div className="absolute bottom-0 left-0 w-[40vw] max-w-[350px] aspect-square bg-muted/5 rounded-full blur-3xl" />

        <div className="absolute bottom-0 right-0 w-[40vw] max-w-[350px] aspect-square bg-accent/5 rounded-full blur-3xl" />
      </div>

      <FestiveStars />

      {/* =====================================
          TORN PAPER NOTE
      ===================================== */}

      <div
        className="absolute left-3 md:left-10 lg:left-20 z-20 drop-shadow-xl"
        style={{
          top: "clamp(100px, 16dvh, 160px)",
          width: "clamp(110px, 34vw, 210px)",
        }}
      >
        <TornNote />
      </div>

      {/* =====================================
          CHRISTMAS CHARACTERS AT THE BOTTOM
      ===================================== */}

      {/* Bottom-left snowman */}

      <motion.div
        initial={{
          opacity: 0,
          x: reduceMotion ? 0 : -80,
          y: reduceMotion ? 0 : 20,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
        }}
        transition={{
          delay: reduceMotion ? 0 : 0.4,
          duration: reduceMotion ? 0 : 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute bottom-0 left-0 md:left-6 lg:left-12 z-20 pointer-events-none"
        style={{
          width: "clamp(72px, min(26vw, 23dvh), 190px)",
        }}
      >
        <Snowman />
      </motion.div>

      {/* Bottom-right Santa */}

      <motion.div
        initial={{
          opacity: 0,
          x: reduceMotion ? 0 : 80,
          y: reduceMotion ? 0 : 20,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
        }}
        transition={{
          delay: reduceMotion ? 0 : 0.7,
          duration: reduceMotion ? 0 : 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute bottom-0 right-0 md:right-6 lg:right-12 z-20 pointer-events-none"
        style={{
          width: "clamp(80px, min(29vw, 25dvh), 210px)",
        }}
      >
        {/* Santa's greeting */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: reduceMotion ? 0 : 1.8,
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="absolute -top-8 right-1 md:-top-10 md:right-2 whitespace-nowrap"
        >
          <p className="font-handwriting text-sm md:text-xl text-accent">
            Ho! Ho! Ho! ♡
          </p>
        </motion.div>

        <SantaClaus />
      </motion.div>

      {/* Christmas presents beside Santa */}

      <motion.div
        initial={{
          opacity: 0,
          scale: reduceMotion ? 1 : 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: reduceMotion ? 0 : 1.2,
          duration: reduceMotion ? 0 : 0.7,
        }}
        className="absolute bottom-0 z-10 pointer-events-none hidden sm:block"
        style={{
          right: "clamp(120px, 18vw, 250px)",
          width: "clamp(65px, 10vw, 130px)",
        }}
      >
        <ChristmasGifts />
      </motion.div>

      {/* =====================================
          MAIN HERO
      ===================================== */}

      <div
        className="absolute inset-x-0 z-10 flex flex-col items-center justify-center px-5 text-center"
        style={{
          top: "clamp(205px, 33dvh, 260px)",
          bottom: "clamp(75px, 15dvh, 130px)",
        }}
      >
        {/* Everything scales within the available space */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
          className="w-full max-w-lg flex flex-col items-center justify-center min-h-0 h-full gap-[clamp(6px,1.6dvh,16px)]"
        >
          {/* Chapter heading */}

          <p className="shrink-0 text-[9px] md:text-[11px] tracking-[0.35em] text-accent">
            BEFORE DECEMBER ENDS
          </p>

          {/* Main title */}

          <h1 className="shrink-0 font-heading text-[clamp(1.9rem,5.5dvh,4.2rem)] leading-[0.95] text-foreground">
            A little something
            <br />
            for you.
          </h1>

          {/* Subtitle */}

          <p className="shrink-0 font-handwriting text-[clamp(1rem,2.8dvh,1.8rem)] text-muted leading-tight max-w-sm">
            Wrapped in snow and unspoken feelings.
          </p>

          {/* Adaptive envelope */}

          <div className="flex-1 min-h-0 w-full flex items-center justify-center">
            <motion.button
              type="button"
              onClick={onOpen}
              aria-label="Open your Christmas letter"
              whileHover={{
                scale: reduceMotion ? 1 : 1.05,
              }}
              whileTap={{
                scale: reduceMotion ? 1 : 0.95,
              }}
              className="cursor-pointer relative flex items-center justify-center max-h-full"
              style={{
                width: "min(48vw, 29dvh, 250px)",
              }}
            >
              {/* Envelope glow */}

              <div className="absolute inset-0 rounded-full bg-primary/25 blur-3xl pointer-events-none" />

              <VintageEnvelope />
            </motion.button>
          </div>

          {/* Open letter button */}

          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{
              scale: reduceMotion ? 1 : 1.04,
            }}
            whileTap={{
              scale: reduceMotion ? 1 : 0.96,
            }}
            className="shrink-0 inline-flex items-center justify-center gap-3 rounded-xl bg-primary border border-accent/30 px-5 md:px-7 py-2.5 md:py-3 text-sm cursor-pointer shadow-xl"
          >
            Open the letter

            <ArrowRight size={16} />
          </motion.button>

          {/* Footer */}

          <p className="shrink-0 font-handwriting text-[clamp(0.95rem,2.5dvh,1.4rem)] text-muted/60">
            Made just for you. ♡
          </p>
        </motion.div>
      </div>

      {/* =====================================
          SHORT SCREEN RESPONSIVE ADJUSTMENTS
      ===================================== */}

      <style jsx>{`
        @media (min-width: 768px) {
          section > div:nth-of-type(3) {
            top: clamp(110px, 20dvh, 220px) !important;
          }
        }

        @media (max-height: 680px) {
          section {
            --landing-compact: 1;
          }

          section > div:last-of-type {
            top: 175px !important;
            bottom: 65px !important;
          }
        }

        @media (max-height: 550px) and (orientation: landscape) {
          section > div:last-of-type {
            top: 65px !important;
            bottom: 12px !important;
          }

          section > div:nth-of-type(3) {
            top: 95px !important;
            width: 125px !important;
          }
        }
      `}</style>
    </section>
  );
}