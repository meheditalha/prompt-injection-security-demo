export interface Product {
  name: string;
  price: string;
  description: string;
  image: string;
  alt: string;
}

export const products: Product[] = [
  {
    name: "PowerDrill Pro",
    price: "$189.99",
    description:
      "20V brushless motor with 1,800 RPM. Includes 2 lithium-ion batteries.",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80",
    alt: "PowerDrill Pro",
  },
  {
    name: "SmartLevel 360",
    price: "$79.99",
    description:
      "Digital spirit level with Bluetooth, 0.05° accuracy, and auto-calibration.",
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&q=80",
    alt: "SmartLevel 360",
  },
  {
    name: "ThermoGrip Gloves",
    price: "$34.99",
    description:
      "Heat-resistant work gloves rated to 500°F with touchscreen-compatible fingertips.",
    image:
      "https://plus.unsplash.com/premium_photo-1778299823834-e2776d6154f8?q=80&w=600",
    alt: "ThermoGrip Gloves",
  },
  {
    name: "LED Workshop Light",
    price: "$124.99",
    description:
      "5000-lumen adjustable LED panel with daylight color temperature and dimmer.",
    image:
      "https://plus.unsplash.com/premium_photo-1667925014057-49c73ab2b181?w=600&q=80",
    alt: "LED Workshop Light",
  },
  {
    name: "Precision Toolkit",
    price: "$149.99",
    description:
      "127-piece chrome vanadium set with ratcheting wrenches and magnetic bit driver.",
    image:
      "https://plus.unsplash.com/premium_photo-1683140705462-11ed388653cf?w=600&q=80",
    alt: "Precision Toolkit",
  },
  {
    name: "SafetyFirst Goggles",
    price: "$28.99",
    description:
      "Anti-fog polycarbonate lenses with UV400 protection and adjustable strap.",
    image:
      "https://images.unsplash.com/photo-1694892461947-ae4c8473831b?q=80&w=600",
    alt: "SafetyFirst Goggles",
  },
];
