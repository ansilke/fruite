import React, { useEffect, useState } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa6";

/* =========================================================
   IMAGES
========================================================= */

const IMAGES = {
  logo: "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_400/v1795616518/Fruite%CC%81_Green_Tree_Logo_nsldzd.png",

  heroDesktop:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_1920/v1795186404/Vibrant_Fruit_Still_Life_on_Cream_Background_cexijz.png",

  heroMobile:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_900/v1795285747/Vibrant_Fruit_Still_Life_with_Fresh_Greenery_qexozj.png",

  heroTablet:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_1400/v1795287579/Vibrant_Tropical_Fruit_Banner_Scene_bnf4qz.png",

  story:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_1000/v1795621656/Subtract_1_zbzgal.png",

  blueberries:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795620124/Dewy_Blueberry_Cluster_with_Green_Leaves_za5cxy.png",

  oranges:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795620442/Juicy_Orange_Slice_with_Leaves_votmhw.png",

  basket:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795620535/Rustic_Crate_of_Fresh_Fruit_ecdkpz.png",

  pineapple:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795619729/Whole_Pineapple_Cut-Out_xylgh4.png",

  corporate:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795621116/Overflowing_Fruit_Bowl_on_Transparent_Background_c9mgto.png",

  occasions:
    "https://res.cloudinary.com/daadrhhk9/image/upload/f_auto,q_auto,w_600/v1795620751/Overflowing_Wicker_Basket_of_Fresh_Fruit_am3cfj.png",
};

/* =========================================================
   CONTACT DETAILS
========================================================= */

const CONTACT = {
  phone: "+91 00000 00000",
  phoneLink: "+910000000000",

  whatsapp: "910000000000",

  email: "hello@example.com",

  instagram: "https://www.instagram.com/yourusername/",
};

/* =========================================================
   SMOOTH SECTION NAVIGATION
========================================================= */

function scrollToSection(id) {
  const element = document.getElementById(id);

  if (!element) return;

  if (id === "home") {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    return;
  }

  const headerOffset = 82;

  const targetPosition =
    element.getBoundingClientRect().top +
    window.scrollY -
    headerOffset;

  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior: "smooth",
  });
}

/* =========================================================
   ARROW ICON
========================================================= */

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M4 12H20M13 5L20 12L13 19"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* =========================================================
   CONTACT ICONS
========================================================= */

function ContactIcon({
  type,
  className = "h-6 w-6",
}) {
  const icons = {
    phone: <FaPhone className={className} />,

    whatsapp: <FaWhatsapp className={className} />,

    instagram: <FaInstagram className={className} />,

    email: <FaEnvelope className={className} />,
  };

  return icons[type] || null;
}

/* =========================================================
   LOADING SCREEN
========================================================= */

function LoadingScreen({ exiting }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex min-h-[100svh] flex-col items-center justify-center bg-[#124c38] transition-transform duration-[1000ms] ease-[cubic-bezier(0.77,0,0.18,1)] ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          src={IMAGES.logo}
          alt="Fruité"
          className="w-[145px] sm:w-[175px] object-contain brightness-0 invert"
          fetchPriority="high"
        />

        <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.3em] text-white/80">
          Premium Fruits. Pure Nature.
        </p>
      </div>

      <div className="absolute bottom-[18%] h-[3px] w-[115px] overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-[45%] rounded-full bg-white animate-[loaderMove_1.4s_ease-in-out_infinite]" />
      </div>

      <p className="absolute bottom-[14%] text-[9px] font-medium tracking-[0.25em] text-white/65">
        FRESHNESS IS LOADING...
      </p>

      <style>{`
        @keyframes loaderMove {
          0% {
            transform: translateX(-120%);
          }

          50% {
            transform: translateX(125%);
          }

          100% {
            transform: translateX(300%);
          }
        }
      `}</style>
    </div>
  );
}

/* =========================================================
   HEADER
========================================================= */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateHeader = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = [
        "home",
        "services",
        "about",
        "contact",
      ];

      const headerMarker = 110;

      let current = "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) return;

        const sectionTop =
          section.getBoundingClientRect().top;

        if (sectionTop <= headerMarker) {
          current = id;
        }
      });

      const contactSection =
        document.getElementById("contact");

      if (contactSection) {
        const contactRect =
          contactSection.getBoundingClientRect();

        const footerReached =
          contactRect.top <= window.innerHeight * 0.72;

        const pageBottomReached =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 10;

        if (footerReached || pageBottomReached) {
          current = "contact";
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", updateHeader, {
      passive: true,
    });

    window.addEventListener("resize", updateHeader);

    updateHeader();

    return () => {
      window.removeEventListener("scroll", updateHeader);

      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  const links = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const navigate = (id) => {
    setMenuOpen(false);

    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#f8f6ed]/15 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/50 shadow-[0_5px_30px_rgba(18,76,56,0.10)]"
          : "bg-transparent backdrop-blur-none border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[60px] sm:h-[60px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-20">

        {/* LOGO */}

        <button
          onClick={() => navigate("home")}
          className="relative z-50"
          aria-label="Go to Home"
        >
          <img
            src={IMAGES.logo}
            alt="Fruité Logo"
            className="h-[34px] sm:h-[39px] w-auto max-w-[90px] object-contain"
            decoding="async"
          />
        </button>

        {/* DESKTOP NAVIGATION */}

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`relative py-2 text-[15px] font-medium transition-colors duration-300 hover:text-[#47812e] ${
                activeSection === link.id
                  ? "text-[#124c38]"
                  : "text-[#263d32]"
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#47812e] transition-all duration-300 ease-out ${
                  activeSection === link.id
                    ? "w-full"
                    : "w-0"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* CONTACT BUTTON */}

        <button
          onClick={() => navigate("contact")}
          className="hidden md:flex items-center gap-3 rounded-full bg-[#124c38] px-6 py-3 text-[12px] font-semibold text-white transition-all duration-300 hover:bg-[#246b4e]"
        >
          Get in Touch

          <ArrowIcon />
        </button>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center text-[#124c38] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <span className="text-3xl">×</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </div>

      {/* MOBILE MENU */}

      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/40 bg-[#f8f6ed]/85 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-8 py-5">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => navigate(link.id)}
              className={`relative border-b border-[#deded2] py-4 text-left text-[15px] text-[#244c3b] transition-all duration-300 ${
                activeSection === link.id
                  ? "font-semibold"
                  : "font-normal"
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-3 right-0 h-[2px] rounded-full bg-[#47812e] transition-all duration-300 ${
                  activeSection === link.id
                    ? "w-8"
                    : "w-0"
                }`}
              />
            </button>
          ))}

          <button
            onClick={() => navigate("contact")}
            className="mt-5 rounded-full bg-[#124c38] px-6 py-3 text-center text-sm text-white"
          >
            Get in Touch →
          </button>
        </nav>
      </div>
    </header>
  );
}

/* =========================================================
   HERO SECTION
========================================================= */

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] w-full overflow-hidden bg-[#f8f6ed] bg-cover bg-center bg-no-repeat"
    >
      {/* RESPONSIVE BACKGROUND IMAGES */}

      <picture className="absolute inset-0 z-0 block h-full w-full">
        <source
          media="(max-width: 767px)"
          srcSet={IMAGES.heroMobile}
        />

        <source
          media="(min-width: 768px) and (max-width: 1279px)"
          srcSet={IMAGES.heroTablet}
        />

        <img
          src={IMAGES.heroDesktop}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* HERO CONTENT */}

      <div className="relative z-10 mx-auto flex min-h-screen min-h-[100svh] w-full max-w-[1440px] items-center px-6 pt-24 pb-12 sm:px-12 lg:px-24 max-md:items-start max-md:px-[8.5%] max-md:pt-[15.5svh] max-md:pb-8 md:max-xl:items-start md:max-xl:px-[5.6%] md:max-xl:pt-[25.5svh] md:max-xl:pb-8 xl:items-center">
        <div className="w-full max-w-[990px] md:max-xl:w-[54%] md:max-xl:max-w-none">

          {/* EYEBROW */}

          <p className="mb-5 text-[15px] font-semibold uppercase tracking-[0.22em] text-[#124c38] max-md:mb-[3.2vw] max-md:text-[3.3vw] md:max-xl:mb-[1.65vw] md:max-xl:text-[1.3vw]">
            Premium Imported Fruits
          </p>

          {/* TITLE */}

          <h1 className="font-sans text-[92px] font-bold leading-[1.02] tracking-[-0.04em] text-[#124c38] sm:text-[52px] lg:text-[70px] max-md:text-[11.5vw] max-md:leading-[0.99] md:max-xl:text-[clamp(42px,6.1vw,82px)]">
            Nature’s
            <br />
            Goodness,
            <br />
            Delivered to You
          </h1>

          {/* DESCRIPTION */}

          <p className="mt-5 max-w-[650px] text-[16px] leading-[1.65] text-[#414940] sm:text-[20px] max-md:mt-[3.5vw] max-md:max-w-[78vw] max-md:text-[3.6vw] max-md:leading-[1.48] md:max-xl:mt-[1.7vw] md:max-xl:max-w-[29vw] md:max-xl:text-[1.3vw]">
            We bring you the freshest and finest fruits from
            around the world — carefully selected for your
            health and happiness.
          </p>

          {/* EXPLORE SERVICES */}

          <button
            type="button"
            onClick={() => scrollToSection("services")}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#124c38] px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_8px_22px_rgba(18,76,56,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#286b4d] hover:gap-4 max-md:mt-[4.5vw] max-md:px-[5.5vw] max-md:py-[3.2vw] max-md:text-[3.4vw] md:max-xl:mt-[2.3vw]"
          >
            Explore Our Services

            <ArrowIcon />
          </button>

          {/* SCROLL INDICATOR */}

          <div className="mt-7 flex items-center gap-4 max-md:mt-[3.5vw] max-md:gap-[3.5vw] md:max-xl:mt-[2.3vw]">
            <svg
              viewBox="0 0 18 58"
              fill="none"
              className="h-[58px] w-[18px] shrink-0 max-md:h-[6.5vw] max-md:w-[4.5vw]"
              aria-hidden="true"
            >
              <path
                d="M9 1V54M2 47L9 55L16 47"
                stroke="#244c3b"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>

            <span className="text-[16px] text-[#667b68] max-md:text-[3.5vw]">
              Scroll to discover
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SERVICES DATA
========================================================= */

const services = [
  {
    id: 1,
    title: "Imported Fruits",
    short: "Premium fruits from the best farms worldwide.",
    description:
      "Discover a carefully selected collection of premium imported fruits sourced from trusted growers around the world. Every selection focuses on freshness, quality and exceptional taste.",
    image: IMAGES.blueberries,
    color: "#d9e7c9",
    tag: "GLOBAL SELECTION",
  },

  {
    id: 2,
    title: "Seasonal Selection",
    short: "Fresh, natural and in season.",
    description:
      "Enjoy fruits that are naturally at their best. Our seasonal selection brings together fresh choices based on the time of year, giving you variety, flavour and natural goodness.",
    image: IMAGES.oranges,
    color: "#f8dc91",
    tag: "SEASONAL FRESHNESS",
  },

  {
    id: 3,
    title: "Home Delivery",
    short: "Bringing freshness to your doorstep.",
    description:
      "Enjoy the convenience of having your favourite fruits delivered to your doorstep. We focus on careful handling and packaging to help your fruits arrive in excellent condition.",
    image: IMAGES.basket,
    color: "#f7d4c4",
    tag: "FRESH TO YOUR DOOR",
  },

  {
    id: 4,
    title: "Custom Orders",
    short: "For events, offices and special occasions.",
    description:
      "Looking for a specific fruit selection? We can help you put together a custom order based on your preferences and requirements. Get in touch with us to discuss your selection.",
    image: IMAGES.pineapple,
    color: "#cde7ef",
    tag: "MADE FOR YOU",
  },

  {
    id: 5,
    title: "Corporate Orders",
    short: "Freshness for your business.",
    description:
      "Bring a fresh touch to your workplace with fruit selections for offices, business spaces and corporate requirements. Contact our team to discuss your needs.",
    image: IMAGES.corporate,
    color: "#f6d9ca",
    tag: "BUSINESS SOLUTIONS",
  },

  {
    id: 6,
    title: "Special Occasions",
    short: "Fruits for your celebrations.",
    description:
      "Make your special moments even more memorable with thoughtfully selected fruit arrangements. Explore fruit options for celebrations, gatherings and gifting.",
    image: IMAGES.occasions,
    color: "#dce9cb",
    tag: "CELEBRATE FRESH",
  },
];

/* =========================================================
   SERVICE POPUP
========================================================= */

function ServicePopup({ service, onClose }) {
  useEffect(() => {
    if (!service) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#10291f]/50 p-4 sm:p-6 backdrop-blur-md animate-[popupFade_.3s_ease]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        key={service.id}
        className="relative w-full max-w-[760px] overflow-hidden rounded-[24px] shadow-[0_25px_90px_rgba(0,0,0,0.2)] animate-[popupEnter_.45s_cubic-bezier(.2,.8,.2,1)]"
        style={{
          backgroundColor: service.color,
        }}
      >
        {/* CLOSE BUTTON */}

        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-2xl text-[#244c3b] transition hover:rotate-90 hover:bg-white"
        >
          ×
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] min-h-[330px]">

          {/* TEXT */}

          <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10">
            <span className="mb-4 text-[10px] font-bold tracking-[0.22em] text-[#45624a]">
              {service.tag}
            </span>

            <h2 className="max-w-[390px] font-sans text-3xl font-bold leading-[1.1] text-[#124c38] sm:text-4xl">
              {service.title}
            </h2>

            <p className="mt-5 max-w-[410px] text-[13px] leading-[1.9] text-[#435347]">
              {service.description}
            </p>

            <button
              onClick={() => {
                onClose();

                setTimeout(() => {
                  scrollToSection("contact");
                }, 350);
              }}
              className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#124c38] px-6 py-3 text-[12px] font-semibold text-white transition-all duration-300 hover:gap-5 hover:bg-[#286b4d]"
            >
              Enquire Now

              <ArrowIcon />
            </button>
          </div>

          {/* IMAGE */}

          <div className="relative flex min-h-[210px] items-end justify-end overflow-hidden p-3 sm:p-5 md:min-h-full">
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              decoding="async"
              className="relative z-0 h-full max-h-[340px] w-full object-contain object-bottom md:max-h-[420px]"
            />
          </div>
        </div>
      </div>

      {/* POPUP ANIMATION */}

      <style>{`
        @keyframes popupFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes popupEnter {
          from {
            opacity: 0;
            transform: translateY(25px) scale(.95);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}

/* =========================================================
   SERVICES SECTION
========================================================= */

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <section
        id="services"
        className="relative flex min-h-[430px] items-center bg-[#f8f6ed] px-6 py-12 sm:px-10 sm:py-14 lg:min-h-[460px] lg:px-20 lg:py-14"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-9 lg:grid-cols-[0.9fr_2.7fr] lg:gap-12">

          {/* INTRO */}

          <div className="max-w-[320px]">
            <p className="mb-3 text-[13px] font-semibold lowercase tracking-wide text-[#244c3b]">
              our services
            </p>

            <h2 className="font-sans text-[38px] font-extrabold leading-[1.08] tracking-tight text-[#124c38] sm:text-[42px] lg:text-[clamp(36px,3.2vw,48px)]">
              More Than
              <br />
              Just Fruits
            </h2>

            <p className="mt-3 max-w-[290px] text-[12px] leading-[1.45] text-[#4f574e] sm:text-[13px]">
              From farm to your table, we ensure every fruit is fresh,
              safe and full of natural goodness.
            </p>
          </div>

          {/* SERVICE CARDS */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                className="group relative flex min-h-[170px] overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(18,76,56,0.12)] focus-visible:outline-2 focus-visible:outline-[#124c38] sm:min-h-[150px] lg:min-h-[142px]"
                style={{
                  backgroundColor: service.color,
                }}
              >
                <div className="relative z-10 flex max-w-[68%] flex-col">
                  <h3 className="font-sans text-[17px] font-bold text-[#263e30]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.6] text-[#4d554b]">
                    {service.short}
                  </p>

                  <span className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#244c3b] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#47812e]">
                    <ArrowIcon />
                  </span>
                </div>

                {/* CARD IMAGE */}

                <div className="absolute bottom-0 right-0 h-[80%] w-[36%] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-101"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE POPUP */}

      {selectedService && (
        <ServicePopup
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </>
  );
}

/* =========================================================
   ABOUT ICONS
========================================================= */

function FeatureIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "globe") {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        {...common}
      >
        <circle cx="16" cy="16" r="12" />

        <path d="M4 16H28M16 4C10 10 10 22 16 28M16 4C22 10 22 22 16 28" />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        {...common}
      >
        <path d="M16 3L27 7V15C27 22 22 27 16 30C10 27 5 22 5 15V7L16 3Z" />

        <path d="M11 16L14 19L21 12" />
      </svg>
    );
  }

  if (type === "leaf") {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        {...common}
      >
        <path d="M27 4C13 4 5 10 5 20C5 25 9 28 13 27C23 25 27 15 27 4Z" />

        <path d="M5 29L22 10" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="h-9 w-9"
      {...common}
    >
      <path d="M16 3L26 9V21L16 29L6 21V9L16 3Z" />

      <path d="M10 16L14 20L22 11" />
    </svg>
  );
}

/* =========================================================
   ABOUT / OUR STORY SECTION
========================================================= */

function OurStory() {
  const features = [
    { icon: "globe", title: "Globally Sourced" },
    { icon: "shield", title: "Quality Checked" },
    { icon: "leaf", title: "Naturally Fresh" },
    { icon: "recycle", title: "Sustainably Minded" },
  ];

  return (
    <section
      id="about"
      className="relative grid w-full min-h-[430px] grid-cols-1 overflow-hidden bg-[#f9d982] lg:grid-cols-[38%_62%]"
    >

      {/* IMAGE */}

      <div className="relative min-h-[230px] overflow-hidden sm:min-h-[260px] lg:min-h-[430px] lg:-mr-[1px] lg:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
        <img
          src={IMAGES.story}
          alt="Fresh tropical fruits"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      {/* CONTENT */}

      <div className="flex items-center px-7 py-9 sm:px-12 sm:py-10 lg:py-8 lg:pl-10 xl:pl-12 xl:pr-16">
        <div className="mx-auto grid w-full max-w-[850px] grid-cols-1 items-center gap-7 md:grid-cols-[1.3fr_0.9fr] md:gap-8">

          {/* TEXT */}

          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#34583d]">
              Our Story
            </p>

            <h2 className="font-sans text-4xl font-bold leading-[1.08] text-[#124c38] sm:text-5xl">
              From Farms
              <br />
              Around the World
            </h2>

            <p className="mt-4 max-w-[410px] text-[13px] leading-[1.7] text-[#45513c]">
              We source the best fruits from trusted farms across
              the globe, so you get unmatched quality, freshness
              and taste — every time.
            </p>

            <button
              onClick={() => scrollToSection("contact")}
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#124c38] px-6 py-3 text-[12px] font-semibold text-white transition-all hover:bg-[#286b4d]"
            >
              Get in Touch

              <ArrowIcon />
            </button>
          </div>

          {/* FEATURES */}

          <div className="border-t border-[#b9a45c] pt-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
            <div className="flex flex-col gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-center gap-3 text-[#244c3b]"
                >
                  <FeatureIcon type={feature.icon} />

                  <span className="text-[13px] font-medium">
                    {feature.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   TESTIMONIALS DATA
========================================================= */

const testimonials = [
  {
    review:
      "Fruité's fruits are always so fresh and delicious. You can really taste the difference in quality!",
    name: "Anjali R.",
    color: "#e9eee3",
  },

  {
    review:
      "The best place to get premium fruits. Their service is excellent and delivery is always on time.",
    name: "Rahul S.",
    color: "#fae9db",
  },

  {
    review:
      "Love the variety and freshness. It's like a little taste of the world at home!",
    name: "Sneha K.",
    color: "#dfebeb",
  },
];

/* =========================================================
   TESTIMONIALS SECTION
========================================================= */

function Testimonials() {
  return (
    <section className="flex min-h-[420px] items-center bg-[#f8f6ed] px-6 py-20 sm:px-10 lg:px-20 lg:py-16">
      <div className="mx-auto grid max-w-[1280px] w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_2.5fr] lg:gap-14">

        {/* TITLE */}

        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#244c3b]">
            Testimonials
          </p>

          <h2 className="font-sans text-3xl font-bold leading-[1.1] text-[#124c38] sm:text-4xl">
            What Our
            <br />
            Customers Say
          </h2>
        </div>

        {/* REVIEW CARDS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="flex min-h-[185px] flex-col justify-center rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: item.color,
              }}
            >
              <p className="text-[12px] leading-[1.8] text-[#3e493e]">
                "{item.review}"
              </p>

              <p className="mt-4 text-[11px] font-bold text-[#244c3b]">
                - {item.name}
              </p>

              <div
                className="mt-2 flex gap-1 text-[19px] text-[#e8a929]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER / CONTACT SECTION
========================================================= */

function Footer() {
  return (
    <footer
      id="contact"
      className="relative mt-[-1px] min-h-[420px] overflow-hidden bg-[#124c38] text-white"
    >

      {/* STATIC ORGANIC CURVE — NO ANIMATION */}

      <div className="pointer-events-none absolute left-0 top-0 w-full">
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="h-[110px] w-full sm:h-[135px] lg:h-[150px]"
          aria-hidden="true"
        >
          <path
            d="
              M0 0
              H1440
              V20
              C1360 48 1290 75 1190 78
              C1090 80 1000 68 900 62
              C790 55 700 64 600 70
              C500 75 400 67 310 55
              C220 42 145 38 80 46
              C45 51 20 58 0 68
              Z
            "
            fill="#f8f6ed"
          />
        </svg>
      </div>

      {/* FOOTER CONTENT */}

      <div className="relative z-10 mx-auto max-w-[1440px] px-7 pb-12 pt-24 sm:px-12 lg:px-20 lg:pt-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">

          {/* BRAND */}

          <div>
            <button
              onClick={() => scrollToSection("home")}
              aria-label="Go to Home"
            >
              <img
                src={IMAGES.logo}
                alt="Fruité Logo"
                loading="lazy"
                decoding="async"
                className="h-[52px] w-auto max-w-[160px] object-contain brightness-0 invert"
              />
            </button>

            <p className="mt-3 max-w-[280px] text-[12px] leading-[1.8] text-white/70">
              Bringing nature's goodness to your doorstep.
              Freshness, quality and happiness in every fruit.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.15em]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              {[
                ["Home", "home"],
                ["Services", "services"],
                ["About", "about"],
                ["Contact", "contact"],
              ].map(([name, id]) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-left text-[12px] text-white/70 transition hover:text-white"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* CONTACT DETAILS */}

          <div>
            <h3 className="mb-5 text-[13px] font-semibold uppercase tracking-[0.15em]">
              Get in Touch
            </h3>

            <div className="flex flex-col gap-5">

              {/* PHONE / CALL */}

              <a
                href={`tel:${CONTACT.phoneLink}`}
                className="group flex items-center gap-4 text-white/80 transition hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition duration-300 group-hover:bg-white group-hover:text-[#124c38]">
                  <ContactIcon type="phone" />
                </span>

                <span>
                  <span className="block text-[10px] text-white/55">
                    Call Us
                  </span>

                  <span className="text-[12px] font-medium">
                    {CONTACT.phone}
                  </span>
                </span>
              </a>

              {/* WHATSAPP */}

              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-white/80 transition hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition duration-300 group-hover:bg-white group-hover:text-[#124c38]">
                  <ContactIcon type="whatsapp" />
                </span>

                <span>
                  <span className="block text-[10px] text-white/55">
                    WhatsApp
                  </span>

                  <span className="text-[12px] font-medium">
                    Chat With Us
                  </span>
                </span>
              </a>

              {/* EMAIL */}

              <a
                href={`mailto:${CONTACT.email}`}
                className="group flex items-center gap-4 text-white/80 transition hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition duration-300 group-hover:bg-white group-hover:text-[#124c38]">
                  <ContactIcon type="email" />
                </span>

                <span>
                  <span className="block text-[10px] text-white/55">
                    Email Us
                  </span>

                  <span className="text-[12px] font-medium">
                    {CONTACT.email}
                  </span>
                </span>
              </a>

              {/* INSTAGRAM */}

              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-white/80 transition hover:text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition duration-300 group-hover:bg-white group-hover:text-[#124c38]">
                  <ContactIcon type="instagram" />
                </span>

                <span>
                  <span className="block text-[10px] text-white/55">
                    Instagram
                  </span>

                  <span className="text-[12px] font-medium">
                    Follow Us
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-[10px] text-white/60">
            © {new Date().getFullYear()} Fruité. All rights reserved.
          </p>

          <button
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 text-[11px] text-white/75 transition hover:text-white"
          >
            Back to Top

            <span className="text-lg">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   MAIN HOME COMPONENT
========================================================= */

function Home() {
  const [loading, setLoading] = useState(true);

  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    window.scrollTo(0, 0);

    const previousOverflow =
      document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";

    let exitTimer;
    let removeTimer;

    const minimumDisplayTime = 700;
    const maximumDisplayTime = 1800;

    const startTime = Date.now();

    const finishLoading = () => {
      const elapsed = Date.now() - startTime;

      const remainingTime = Math.max(
        0,
        minimumDisplayTime - elapsed
      );

      exitTimer = window.setTimeout(() => {
        setExiting(true);

        removeTimer = window.setTimeout(() => {
          setLoading(false);

          document.documentElement.style.overflow =
            previousOverflow;

          window.scrollTo(0, 0);
        }, 1000);
      }, Math.min(remainingTime, maximumDisplayTime));
    };

    const fallbackTimer = window.setTimeout(
      finishLoading,
      maximumDisplayTime
    );

    if (document.readyState === "complete") {
      window.clearTimeout(fallbackTimer);
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, {
        once: true,
      });
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);

      window.removeEventListener("load", finishLoading);

      document.documentElement.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <main className="w-full overflow-x-hidden bg-[#f8f6ed] font-sans">

      {/* LOADING SCREEN */}

      {loading && <LoadingScreen exiting={exiting} />}

      {/* HEADER */}

      <Header />

      {/* HERO */}

      <Hero />

      {/* SERVICES */}

      <Services />

      {/* ABOUT */}

      <OurStory />

      {/* TESTIMONIALS */}

      <Testimonials />

      {/* CONTACT / FOOTER */}

      <Footer />
    </main>
  );
}

export default Home;