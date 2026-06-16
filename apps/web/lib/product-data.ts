export const products = [
  {
    id: "prod-001",
    name: "قميص أبيض بسحاب",
    type: "سحاب كامل (Zip-up)",
    color: "أبيض",
    price: 3900,
    image: "/Screenshot From 2026-06-16 05-55-21.png",
    description: "قميص كلاسيكي باللون الأبيض الناصع مع سحاب كامل وطبعة بسيطة على الصدر.",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    rating: 4.5,
  },
  {
    id: "prod-002",
    name: "قميص أزرق سماوي عادي",
    type: "بلوفر (Pullover)",
    color: "أزرق سماوي",
    price: 3500,
    image: "/Screenshot From 2026-06-16 05-55-35.png",
    description: "قميص مريح بلون أزرق سماوي هادئ، يتميز بجيوب أمامية وطبعة ناعمة.",
    sizes: ["M", "L", "XL"],
    inStock: true,
    rating: 4.7,
  },
  {
    id: "prod-003",
    name: "قميص رمادي فاتح بسحاب",
    type: "سحاب كامل (Zip-up)",
    color: "رمادي فاتح",
    price: 3900,
    image: "/Screenshot From 2026-06-16 05-55-47.png",
    description: "قميص رمادي كاجوال بخامات ممتازة وسحاب متين، مثالي للمظهر اليومي.",
    sizes: ["S", "M", "L"],
    inStock: false,
    rating: 4.3,
  },
  {
    id: "prod-004",
    name: "قميص رمادي غامق عادي",
    type: "بلوفر (Pullover)",
    color: "رمادي غامق",
    price: 3500,
    image: "/Screenshot From 2026-06-16 05-55-57.png",
    description: "قميص بلوفر بلون رمادي فاحم وتصميم مريح وعصري.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.8,
  },
  {
    id: "prod-005",
    name: "قميص أسود مطفي عادي",
    type: "بلوفر (Pullover)",
    color: "أسود",
    price: 3700,
    image: "/Screenshot From 2026-06-16 05-56-02.png",
    description: "قميص أسود أنيق وناعم، قطعة أساسية لا غنى عنها في خزانة ملابسك.",
    sizes: ["M", "L", "XL"],
    inStock: true,
    rating: 4.9,
  },
];

export interface Product {
  id: string;
  name: string;
  type: string;
  color: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  inStock: boolean;
  rating: number;
}

export interface Wilaya {
  id: number;
  name: string;
  name_ar: string;
}

export interface Commune {
  id: string;
  post_code: string;
  name: string;
  wilaya_id: string;
  ar_name: string;
  longitude: string;
  latitude: string;
}