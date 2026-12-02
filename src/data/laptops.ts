// File: src/data/laptops.ts
// Data contoh untuk katalog (konfigurasi & harga perkiraan, bukan harga resmi).

export type Tier = "friendly" | "mainstream" | "advanced" | "expert";

export type Laptop = {
  id: string;
  name: string;
  brand: string;
  tier: Tier;
  price: number; // dalam Rupiah (perkiraan)
  tagline: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  display: string;
  power: number; // skor performa 0-100 (relatif, untuk bar visual)
};

export const tierInfo: Record<Tier, { label: string; range: string; desc: string }> = {
  friendly: {
    label: "Friendly",
    range: "± Rp 9 – 13 jt",
    desc: "Pemula & pelajar: game esports dan e-sport ringan lancar.",
  },
  mainstream: {
    label: "Mainstream",
    range: "± Rp 14 – 20 jt",
    desc: "Game AAA di setting menengah-tinggi dengan harga masuk akal.",
  },
  advanced: {
    label: "Advanced",
    range: "± Rp 22 – 35 jt",
    desc: "Performa tinggi untuk gamer serius dan konten kreator.",
  },
  expert: {
    label: "Expert",
    range: "± Rp 45 jt ke atas",
    desc: "Spek gahar tanpa kompromi: 4K, ray tracing, dan streaming.",
  },
};

export const laptops: Laptop[] = [
  {
    id: "acer-nitro-v-15",
    name: "Acer Nitro V 15",
    brand: "Acer",
    tier: "friendly",
    price: 11500000,
    tagline: "Gerbang masuk dunia gaming laptop.",
    cpu: "Ryzen 5 / Core i5 seri H",
    gpu: "NVIDIA RTX 3050 / 4050",
    ram: "16 GB DDR5",
    storage: "512 GB SSD",
    display: '15.6" FHD 144 Hz',
    power: 35,
  },
  {
    id: "lenovo-loq-15",
    name: "Lenovo LOQ 15",
    brand: "Lenovo",
    tier: "friendly",
    price: 12500000,
    tagline: "Pendingin tangguh di kelas harga terjangkau.",
    cpu: "Core i5 seri H",
    gpu: "NVIDIA RTX 3050 / 4050",
    ram: "16 GB DDR5",
    storage: "512 GB SSD",
    display: '15.6" FHD 144 Hz',
    power: 38,
  },
  {
    id: "hp-victus-15",
    name: "HP Victus 15",
    brand: "HP",
    tier: "friendly",
    price: 13000000,
    tagline: "Desain kalem, cocok untuk kuliah dan main game.",
    cpu: "Ryzen 5 seri H",
    gpu: "NVIDIA RTX 4050",
    ram: "16 GB DDR5",
    storage: "512 GB SSD",
    display: '15.6" FHD 144 Hz',
    power: 42,
  },
  {
    id: "asus-tuf-a15",
    name: "ASUS TUF Gaming A15",
    brand: "ASUS",
    tier: "mainstream",
    price: 17500000,
    tagline: "Bodi tahan banting, performa seimbang.",
    cpu: "Ryzen 7 seri H",
    gpu: "NVIDIA RTX 4060",
    ram: "16 GB DDR5",
    storage: "512 GB - 1 TB SSD",
    display: '15.6" FHD 144 Hz',
    power: 55,
  },
  {
    id: "msi-katana-15",
    name: "MSI Katana 15",
    brand: "MSI",
    tier: "mainstream",
    price: 19500000,
    tagline: "Layar cepat dengan GPU kelas menengah-atas.",
    cpu: "Core i7 seri H",
    gpu: "NVIDIA RTX 4060",
    ram: "16 GB DDR5",
    storage: "1 TB SSD",
    display: '15.6" FHD 144 Hz',
    power: 58,
  },
  {
    id: "lenovo-legion-5",
    name: "Lenovo Legion 5i",
    brand: "Lenovo",
    tier: "advanced",
    price: 28000000,
    tagline: "Keyboard nyaman dan pendinginan yang stabil.",
    cpu: "Core i7 seri HX",
    gpu: "NVIDIA RTX 5060 / 5070",
    ram: "32 GB DDR5",
    storage: "1 TB SSD",
    display: '16" WQXGA 165 Hz',
    power: 74,
  },
  {
    id: "asus-rog-strix-g16",
    name: "ASUS ROG Strix G16",
    brand: "ASUS",
    tier: "advanced",
    price: 34000000,
    tagline: "Gaming agresif dengan tampilan RGB khas ROG.",
    cpu: "Core i9 seri HX",
    gpu: "NVIDIA RTX 5070 Ti",
    ram: "32 GB DDR5",
    storage: "1 TB SSD",
    display: '16" QHD+ 240 Hz',
    power: 82,
  },
  {
    id: "razer-blade-16",
    name: "Razer Blade 16",
    brand: "Razer",
    tier: "expert",
    price: 55000000,
    tagline: "Bodi aluminium tipis dengan tenaga flagship.",
    cpu: "Ryzen AI 9 / Core Ultra 9",
    gpu: "NVIDIA RTX 5080",
    ram: "32 GB DDR5",
    storage: "2 TB SSD",
    display: '16" OLED QHD+ 240 Hz',
    power: 92,
  },
  {
    id: "alienware-m18",
    name: "Alienware m18",
    brand: "Dell",
    tier: "expert",
    price: 75000000,
    tagline: "Desktop replacement 18 inci tanpa kompromi.",
    cpu: "Core i9 seri HX",
    gpu: "NVIDIA RTX 5090",
    ram: "64 GB DDR5",
    storage: "2 TB SSD",
    display: '18" QHD+ 165 Hz',
    power: 100,
  },
];
