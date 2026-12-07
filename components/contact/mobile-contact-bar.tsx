"use client";

import { usePathname } from "next/navigation";
import { FaPhone, FaWhatsapp } from "react-icons/fa6";
import {
  TrackedPhoneLink,
  TrackedWhatsappLink,
} from "@/components/analytics/tracked-links";

/**
 * WhatsApp and Call buttons pinned to the bottom of the screen on phones.
 * Hidden on /match, which has its own step-by-step flow.
 */
export function MobileContactBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/match")) return null;
  return (
    <nav className="mobileContactBar" aria-label="Contact Malaika Studios">
      <TrackedWhatsappLink placement="mobile_bar" className="mobileContactWa">
        <FaWhatsapp aria-hidden /> WhatsApp us
      </TrackedWhatsappLink>
      <TrackedPhoneLink placement="mobile_bar" className="mobileContactCall">
        <FaPhone aria-hidden /> Call
      </TrackedPhoneLink>
    </nav>
  );
}
