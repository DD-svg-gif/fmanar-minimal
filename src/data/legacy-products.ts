import type { Product } from "@/routes/products";

const OSS_BASE_URL = "https://haiwaifmanarcp.oss-cn-hongkong.aliyuncs.com/Luxury";

export const legacyProductsByCategory: Record<string, Product[]> = {
  "Living Room": [
    // --- 新增：visio living room 系列 ---
    {
      name: "Babylon Curved Sofa",
      img: `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa1.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa2.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa3.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa4.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa5.png`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Curved%20Sofa6.png`
      ],
      tag: "NEW",
      desc: "Visionnaire-inspired Grand Curved Silhouette · High-Density Memory Foam"
    },
    {
      name: "Babylon Standard Sofa",
      img: `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa1.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa2.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa3.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa4.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa5.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa6.jpg`,
        `${OSS_BASE_URL}/visio%20living%20room/Babylon%20Sofa7.jpg`
      ],
      tag: "NEW",
      desc: "Tailored Italian Upholstery · Solid Wood Foundation"
    },
    // --- 原有 Living 经典产品 ---
    {
      name: "Newert Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Newert%20safa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Newert%20safa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Newert%20safa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Newert%20safa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Newert%20safa4.jpg`
      ],
      tag: "NEW",
      desc: "Curved Solid Beech Wood Frame · High-density foam padding"
    },
    {
      name: "Embrace Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Embrace%20sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Embrace%20sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Embrace%20sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Embrace%20sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Embrace%20sofa4.jpg`
      ],
      tag: "NEW",
      desc: "Embracing Organic Curves"
    },
    {
      name: "Bainton Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Bainton%20Sofa5.jpg`
      ],
      desc: "Full-Grain Aniline Leather"
    },
    {
      name: "Lyman Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Lyman%20Sofa5.jpg`
      ],
      desc: "Deep Lounge Ergonomics"
    },
    {
      name: "Havergate Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Havergate%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Havergate%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Havergate%20Sofa2.jpg`
      ],
      desc: "Architectural Proportions"
    },
    {
      name: "Elena Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa5.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Elena%20Sofa6.JPG`
      ],
      desc: "Italian Tailoring Detail"
    },
    {
      name: "Krezer Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Krezer%20Sofa5.jpg`
      ],
      desc: "High-Resilience Dual Layer"
    },
    {
      name: "Five Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Five%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Five%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Five%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Five%20Sofa3.jpg`
      ],
      desc: "Modular Multi-Configuration"
    },
    {
      name: "Leather Belt Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Leather%20Belt%20Sofa5.jpg`
      ],
      tag: "NEW",
      desc: "Saddle Leather Straps & Brass"
    },
    {
      name: "Malawi Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa5.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa6.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Malawi%20Sofa7.jpg`
      ],
      desc: "Sculptural Curved Backrest"
    },
    {
      name: "Rhapsody Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Rhapsody%20Sofa5.jpg`
      ],
      desc: "Tactile Luxury Bouclé"
    },
    {
      name: "Tucson Blues Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Tucson%20Blues%20Sofa5.jpg`
      ],
      desc: "Nubuck Leather Finish"
    },
    {
      name: "Siena Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Siena%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Siena%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Siena%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Siena%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Siena%20Sofa4.jpg`
      ],
      desc: "Minimalist Villa Living"
    },
    {
      name: "Annual Ring Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Annual%20Ring%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room3/Annual%20Ring%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Annual%20Ring%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room3/Annual%20Ring%20Sofa3.jpg`
      ],
      desc: "Natural Grain Wooden Accent"
    },
    {
      name: "Stone Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa5.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa6.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Stone%20Sofa7.jpg`
      ],
      desc: "Low-Profile Lounge"
    },
    {
      name: "Tiverton Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa5.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa6.png`,
        `${OSS_BASE_URL}/Living%20room4/Tiverton%20Sofa7.png`
      ],
      desc: "Feather Down Fillings"
    },
    {
      name: "Now Barton Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Now%20Barton%20Sofa5.jpg`
      ],
      desc: "Modern Clean Lines"
    },
    {
      name: "Ramsey Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Ramsey%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Ramsey%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Ramsey%20Sofa2.jpg`
      ],
      desc: "Solid Beech Foundation"
    },
    {
      name: "Supercar Sofa",
      img: `${OSS_BASE_URL}/Living%20room3/Supercar%20Sofa.jpg`,
      desc: "Dynamic Aerodynamic Form"
    },
    {
      name: "Winston Sofa",
      img: `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa1.jpg`,
      images: [
        `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa1.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa2.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa3.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa4.jpg`,
        `${OSS_BASE_URL}/Living%20room4/Winston%20Sofa5.jpg`
      ],
      desc: "Grand Hospitality Scale"
    }
  ],
  "Dining Room": [
    {
      name: "Barton Dining Table",
      img: `${OSS_BASE_URL}/dining%20room4/Barton%20Dining%20Table1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room4/Barton%20Dining%20Table1.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Barton%20Dining%20Table2.jpg`
      ],
      tag: "NEW",
      desc: "Handcrafted Natural Marble & Timber"
    },
    {
      name: "Majestic Dining Table",
      img: `${OSS_BASE_URL}/dining%20room3/Majestic%20Dining%20Table1.JPG`,
      images: [
        `${OSS_BASE_URL}/dining%20room3/Majestic%20Dining%20Table1.JPG`,
        `${OSS_BASE_URL}/dining%20room3/Majestic%20Dining%20Table2.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Majestic%20Dining%20Table3.jpg`
      ],
      desc: "Sculptural Central Pedestal"
    },
    {
      name: "Newent Dining Table",
      img: `${OSS_BASE_URL}/dining%20room4/Newent%20Dining%20Table1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room4/Newent%20Dining%20Table1.jpg`
      ],
      desc: "Curved Solid Beech Base"
    },
    {
      name: "Raglan Dining Table",
      img: `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table1.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table2.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table3.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table4.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Raglan%20Dining%20Table5.jpg`
      ],
      desc: "Brushed Champagne Metal Accents"
    },
    {
      name: "Ramsey Dining Table",
      img: `${OSS_BASE_URL}/dining%20room4/Ramsey%20Dining%20Table1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room4/Ramsey%20Dining%20Table1.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Ramsey%20Dining%20Table2.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Ramsey%20Dining%20Table3.jpg`
      ],
      desc: "Solid Hardwood Joinery"
    },
    {
      name: "Stamboul Dining Table",
      img: `${OSS_BASE_URL}/dining%20room4/Stamboul%20Dining%20Teble1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room4/Stamboul%20Dining%20Teble1.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Stamboul%20Dining%20Teble2.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Stamboul%20Dining%20Teble3.jpg`,
        `${OSS_BASE_URL}/dining%20room4/Stamboul%20Dining%20Teble4.jpg`
      ],
      desc: "Exotic Wood Veneer Top"
    },
    {
      name: "V-Dining Table",
      img: `${OSS_BASE_URL}/dining%20room3/V-Dining%20Table.JPG`,
      desc: "Geometric Architectural V-Leg"
    },
    {
      name: "Greca Dining Table",
      img: `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table1.jpg`,
      images: [
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table1.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table2.jpg`,
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table3.JPG`,
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table4.JPG`,
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table5.JPG`,
        `${OSS_BASE_URL}/dining%20room3/Greca%20Dining%20Table6.JPG`
      ],
      desc: "Polished Quartzite Surface"
    }
  ],
  Bedroom: [
    // --- 新增：visi bed room 系列 ---
    {
      name: "Land System Boiserie Bed",
      img: `${OSS_BASE_URL}/visi%20bed%20room/Land%20System%20Boiserie%20Bed1.JPG`,
      images: [
        `${OSS_BASE_URL}/visi%20bed%20room/Land%20System%20Boiserie%20Bed1.JPG`,
        `${OSS_BASE_URL}/visi%20bed%20room/Land%20System%20Boiserie%20Bed2.JPG`,
        `${OSS_BASE_URL}/visi%20bed%20room/Land%20System%20Boiserie%20Bed3.JPG`,
        `${OSS_BASE_URL}/visi%20bed%20room/Land%20System%20Boiserie%20Bed4.JPG`
      ],
      tag: "NEW",
      desc: "Integrated Boiserie Wall Panel System · Luxurious Upholstered Headboard"
    },
    // --- 原有 Bedroom 经典产品 ---
    {
      name: "Gesu Bed",
      img: `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed3.jpg`,
        `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed4.jpg`,
        `${OSS_BASE_URL}/bed%20room3/Gesu%20Bed5.jpg`
      ],
      tag: "NEW",
      desc: "Architectural Curved Headboard"
    },
    {
      name: "Havergate Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Havergate%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Havergate%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Havergate%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Havergate%20Bed3.jpg`
      ],
      desc: "Padded Surround Platform"
    },

    {
      name: "Lyman Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Lyman%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Lyman%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Lyman%20Bed2.jpg`
      ],
      desc: "Cocooning Winged Comfort"
    },
    {
      name: "Malawi Bed",
      img: `${OSS_BASE_URL}/bed%20room3/Malawi%20Bed1.JPG`,
      images: [
        `${OSS_BASE_URL}/bed%20room3/Malawi%20Bed1.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Malawi%20Bed2.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Malawi%20Bed3.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Malawi%20Bed4.JPG`
      ],
      desc: "Curved Minimalist Silhouette"
    },
    {
      name: "Midas Bed",
      img: `${OSS_BASE_URL}/bed%20room3/Midas%20%20Bed1.JPG`,
      images: [
        `${OSS_BASE_URL}/bed%20room3/Midas%20%20Bed1.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Midas%20%20Bed2.JPG`
      ],
      desc: "Brushed Gold Trim Detail"
    },
    {
      name: "Newert Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Newert%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Newert%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Newert%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Newert%20Bed3.jpg`
      ],
      desc: "Solid Beech Platform Base"
    },
    {
      name: "Newert Extra-Wide Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Newert%20Extra-Wide%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Newert%20Extra-Wide%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Newert%20Extra-Wide%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Newert%20Extra-Wide%20Bed3.jpg`
      ],
      desc: "Integrated Extended Wall Panels"
    },
    {
      name: "Now V-Wide Bed",
      img: `${OSS_BASE_URL}/bed%20room3/Now%20V-Wide%20Bed1.JPG`,
      images: [
        `${OSS_BASE_URL}/bed%20room3/Now%20V-Wide%20Bed1.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Now%20V-Wide%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room3/Now%20V-Wide%20Bed3.jpg`
      ],
      desc: "Geometric Grid Upholstery"
    },
    {
      name: "Ramsey Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Ramsey%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Ramsey%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Ramsey%20Bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Ramsey%20Bed3.jpg`
      ],
      desc: "Tailored Linen & Leather"
    },
    {
      name: "Rhapsody-Wide Bed",
      img: `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed1.JPG`,
      images: [
        `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed1.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed2.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed3.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed4.JPG`,
        `${OSS_BASE_URL}/bed%20room3/Rhapsody-Wide%20Bed5.JPG`
      ],
      desc: "Floating Nightstand Integration"
    },
    {
      name: "Stamford Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Stamford%20Bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Stamford%20Bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Stamford%20Bed2.jpg`
      ],
      desc: "High-Density Velvet Headboard"
    },
    {
      name: "Brixton Bed",
      img: `${OSS_BASE_URL}/bed%20room4/Brixton%20bed1.jpg`,
      images: [
        `${OSS_BASE_URL}/bed%20room4/Brixton%20bed1.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Brixton%20bed2.jpg`,
        `${OSS_BASE_URL}/bed%20room4/Brixton%20bed3.jpg`
      ],
      desc: "Sculptural Wingback Form"
    }
  ],
  "Office Room": [
    {
      name: "Elena Desk",
      img: `${OSS_BASE_URL}/office%20room3/Elena%20Desk1.JPG`,
      images: [
        `${OSS_BASE_URL}/office%20room3/Elena%20Desk1.JPG`,
        `${OSS_BASE_URL}/office%20room3/Elena%20Desk2.jpg`
      ],
      tag: "NEW",
      desc: "Full-Grain Leather Writing Surface"
    },
    {
      name: "President Desk",
      img: `${OSS_BASE_URL}/office%20room4/President%20Desk.jpg`,
      images: [
        `${OSS_BASE_URL}/office%20room4/President%20Desk.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk1.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk2.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk3.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk4.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk5.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk6.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk7.jpg`,
        `${OSS_BASE_URL}/office%20room4/President%20writing-desk8.jpg`
      ],
      desc: "Solid Beech Structure & Brass Accents"
    },
    {
      name: "Raglan Desk",
      img: `${OSS_BASE_URL}/office%20room4/Styal%20desk1.jpg`,
      images: [
        `${OSS_BASE_URL}/office%20room4/Styal%20desk1.jpg`,
        `${OSS_BASE_URL}/office%20room4/Styal%20desk2.jpg`,
        `${OSS_BASE_URL}/office%20room4/Styal%20desk3.jpg`,
        `${OSS_BASE_URL}/office%20room4/Styal%20desk4.jpg`
      ],
      desc: "Cantilevered Floating Top"
    },
    {
      name: "Stamboul Desk",
      img: `${OSS_BASE_URL}/office%20room3/Antigua%20desk1.JPG`,
      images: [
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk1.JPG`,
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk2.jpg`,
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk3.jpg`,
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk4.jpg`,
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk5.jpg`,
        `${OSS_BASE_URL}/office%20room3/Antigua%20desk6.jpg`
      ],
      desc: "Hand-Matched Walnut Veneer"
    },
    {
      name: "Arrakis Desk",
      img: `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk1.jpg`,
      images: [
        `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk1.jpg`,
        `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk2.jpg`,
        `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk3.jpg`,
        `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk4.jpg`,
        `${OSS_BASE_URL}/office%20room3/Arrakis%20Desk5.jpg`
      ],
      desc: "Aerodynamic Luxury Executive Curve"
    },
    {
      name: "Medusa Desk",
      img: `${OSS_BASE_URL}/office%20room3/Medusa%20Desk1.jpg`,
      images: [
        `${OSS_BASE_URL}/office%20room3/Medusa%20Desk1.jpg`,
        `${OSS_BASE_URL}/office%20room3/Medusa%20Desk2.jpg`,
        `${OSS_BASE_URL}/office%20room3/Medusa%20Desk3.jpg`
      ],
      desc: "Sculptural Executive Design"
    }
  ],
};

