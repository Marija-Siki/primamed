import { FaPhoneAlt } from "react-icons/fa";

export const PHONE_DISPLAY = "061 119 72 72";
export const PHONE_HREF = "tel:+381611197272";

// Large "call us" button (used in the hero section).
export const CallButton = ({ className = "" }) => (
  <a
    href={PHONE_HREF}
    className={`inline-flex items-center gap-3 bg-brightColor text-white text-lg md:text-xl font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-hoverColor transition duration-300 ease-in-out ${className}`}
  >
    <FaPhoneAlt />
    <span>Pozovite nas: {PHONE_DISPLAY}</span>
  </a>
);

// Floating round button, always visible on phones and tablets.
export const FloatingCallButton = () => (
  <a
    href={PHONE_HREF}
    aria-label={`Pozovite nas: ${PHONE_DISPLAY}`}
    className="lg:hidden fixed right-5 z-[998] flex items-center justify-center w-16 h-16 rounded-full bg-brightColor text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)] hover:bg-hoverColor transition duration-300 animate-call-pulse"
    style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
  >
    <FaPhoneAlt size={26} />
  </a>
);
