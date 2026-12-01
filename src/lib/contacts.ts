export const publicContacts = {
  investor: "perminus@technophilesafrica.com",
  general: "contact@technophilesafrica.com",
} as const;
/** The group's call and WhatsApp line, shown as +254 722 714 516. */
export const whatsappNumber = "254722714516";

/** The founder's public code profile, shown in the footer and the contact section. */
export const founderGitHub = "https://github.com/Perminus-Nyangena";

/** Opens a WhatsApp chat with the group line, with a ready-to-send first message. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
