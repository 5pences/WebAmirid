export interface ProductColor {
  name: string;
  value: string;
  hex: string;
}

export interface Accessory {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export interface PowerOption {
  id: string;
  label: string;
  kw: number;
  price: number;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  basePrice: number;
  features: string[];
  specifications: Record<string, string>;
  colors: ProductColor[];
  powerOptions: PowerOption[];
  accessories: Accessory[];
  images: string[];
}

export const amiridCharger: Product = {
  id: "amirid-home-charger",
  name: "Amirid Home",
  tagline: "Smart EV Charging, Simplified",
  description:
    "The Amirid Home charger delivers fast, reliable charging for your electric vehicle. With a sleek, compact design and smart connectivity features, it seamlessly integrates into your home. Monitor and control your charging sessions from anywhere with the Amirid app.",
  basePrice: 699,
  features: [
    "Up to 22kW fast charging",
    "Built-in Wi-Fi & Bluetooth connectivity",
    "Smart scheduling & off-peak charging",
    "Real-time energy monitoring via app",
    "Universal compatibility with all EVs",
    "IP65 weatherproof rated",
    "LED status indicator ring",
    "Dynamic load balancing",
    "OCPP 1.6J compatible",
    "5-year manufacturer warranty",
  ],
  specifications: {
    "Power Output": "7kW / 22kW (selectable)",
    "Supply Voltage": "230V AC (single phase) / 400V AC (three phase)",
    "Max Current": "32A",
    Connector: "Type 2 (IEC 62196)",
    "Cable Length": "5m tethered cable",
    Dimensions: "320mm x 220mm x 110mm",
    Weight: "5.2kg",
    "IP Rating": "IP65",
    "Operating Temperature": "-25°C to +50°C",
    Connectivity: "Wi-Fi 802.11 b/g/n, Bluetooth 5.0",
    Certification: "CE, UKCA, MID certified",
    Installation: "Wall-mounted",
    Warranty: "5 years",
  },
  colors: [
    { name: "Midnight Black", value: "black", hex: "#1a1a2e" },
    { name: "Arctic White", value: "white", hex: "#f0f0f5" },
    { name: "Slate Grey", value: "grey", hex: "#4a5568" },
    { name: "Ocean Blue", value: "blue", hex: "#2563eb" },
    { name: "Forest Green", value: "green", hex: "#059669" },
  ],
  powerOptions: [
    {
      id: "7kw",
      label: "7kW",
      kw: 7,
      price: 0,
      description:
        "Standard home charging – ideal for overnight charging on a single-phase supply. Adds ~30 miles of range per hour.",
    },
    {
      id: "22kw",
      label: "22kW",
      kw: 22,
      price: 250,
      description:
        "Fast home charging – requires a three-phase supply. Adds ~90 miles of range per hour for compatible vehicles.",
    },
  ],
  accessories: [
    {
      id: "cable-holder",
      name: "Cable Management Holder",
      description:
        "Wall-mounted cable holder to keep your charging cable neatly organised.",
      price: 29,
    },
    {
      id: "pedestal",
      name: "Freestanding Pedestal",
      description:
        "Durable steel pedestal for ground-mounted installation when wall mounting is not possible.",
      price: 149,
    },
    {
      id: "solar-integration",
      name: "Solar Integration Module",
      description:
        "Connect to your solar panels and prioritise charging from your own generated energy.",
      price: 99,
    },
    {
      id: "rfid-cards",
      name: "RFID Access Cards (Pack of 3)",
      description:
        "Secure access cards to restrict charger usage. Ideal for shared driveways.",
      price: 19,
    },
    {
      id: "extended-warranty",
      name: "Extended Warranty (+3 Years)",
      description:
        "Extend your manufacturer warranty to a total of 8 years for complete peace of mind.",
      price: 79,
    },
  ],
  images: [],
};

export const allProducts: Product[] = [amiridCharger];
