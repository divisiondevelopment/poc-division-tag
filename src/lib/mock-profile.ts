import type { UserProfile } from "@/types";

export const mockProfile: UserProfile = {
  id: "bernardo-mesquita",
  name: "Bernardo Mesquita",
  role: "Product Designer",
  company: "Division Tag",
  bio: "Construindo produtos que as pessoas realmente amam usar.",
  avatar: "/avatars/bernardo.jpg",
  email: "beemesquitaa@gmail.com",
  phone: "5511999887766",
  website: "https://divisiontag.com",
  location: "São Paulo, SP",
  socialLinks: [
    {
      platform: "linkedin",
      url: "https://linkedin.com/in/bernardomesquita",
      label: "LinkedIn",
    },
    {
      platform: "instagram",
      url: "https://instagram.com/bernardomesquita",
      label: "Instagram",
    },
    {
      platform: "github",
      url: "https://github.com/BeeMesquitaa",
      label: "GitHub",
    },
    {
      platform: "website",
      url: "https://divisiontag.com",
      label: "Website",
    },
  ],
  eventMode: {
    active: true,
    context: "Tech Summit SP 2026 · Estande B7 · Mesa de mentoria em produto",
  },
};
