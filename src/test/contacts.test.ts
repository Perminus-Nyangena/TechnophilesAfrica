import { describe, expect, it } from "vitest";
import { founderGitHub, publicContacts, whatsappLink } from "@/lib/contacts";
import { agpContact } from "@/data/agroevolution-processing";

describe("Public enquiry destinations", () => {
  it("directs investors to Perminus", () => {
    expect(publicContacts.investor).toBe("perminus@technophilesafrica.com");
  });
  it("directs other enquiries to contact", () => {
    expect(publicContacts.general).toBe("contact@technophilesafrica.com");
  });
  it("opens WhatsApp chats on the group line +254 722 714 516", () => {
    expect(whatsappLink("Hi there")).toBe("https://wa.me/254722714516?text=Hi%20there");
  });
  it("uses the approved Processing phone line", () => {
    expect(agpContact.phone).toBe("+254 722 714 516");
  });
  it("uses the approved Processing WhatsApp line", () => {
    expect(agpContact.whatsapp).toBe("254722714516");
  });
  it("points the founder's code profile at github.com/Perminus-Nyangena", () => {
    expect(founderGitHub).toBe("https://github.com/Perminus-Nyangena");
  });
});
