/**
 * DRY FRUIT FARM (DFF) — INTERACTIVE SYSTEM & PRODUCT ENGINE
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. COMPLETE DRY FRUIT FARM PRODUCT DATABASE
     -------------------------------------------------------------------------- */
  const products = [
    {
      id: "pistachio-iranian",
      name: "Pistachio Iranian",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Authentic Iranian pistachios with a distinct aroma and naturally sweet taste.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/pistachio-iranian-671583.webp",
      badge: "-28% OFF",
      variants: {
        "200g": { price: 429, mrp: 600, discount: "28% off" },
        "400g": { price: 849, mrp: 1200, discount: "29% off" },
        "1kg": { price: 2099, mrp: 3000, discount: "30% off" },
        "2kg": { price: 3997, mrp: 5000, discount: "20% off" }
      }
    },
    {
      id: "pistachio-akhabri",
      name: "Pistachio Akhabri",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "High-grade Akhabri pistachios known for their bold flavor and rich crunch.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/pistachio-akhabri-967973.webp",
      badge: "-24% OFF",
      variants: {
        "200g": { price: 459, mrp: 600, discount: "24% off" },
        "400g": { price: 899, mrp: 1000, discount: "10% off" },
        "1kg": { price: 2199, mrp: 2500, discount: "12% off" },
        "2kg": { price: 4299, mrp: 5000, discount: "14% off" }
      }
    },
    {
      id: "almonds-california",
      name: "Almonds California",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "High-quality California almonds, crunchy and nutritious, perfect for daily snacking.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/almonds-california-624172.webp",
      badge: "-32% OFF",
      variants: {
        "200g": { price: 270, mrp: 400, discount: "32% off" },
        "400g": { price: 520, mrp: 800, discount: "35% off" },
        "1kg": { price: 1200, mrp: 2000, discount: "40% off" },
        "2kg": { price: 2250, mrp: 3000, discount: "25% off" }
      }
    },
    {
      id: "almonds-mamra-jambo",
      name: "Almonds Mamra Jambo",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Extra-large Mambra almonds known for their bold crunch and superior taste.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/8f181022-748c-4e17-84e3-a45f87183097/1786189726639_0.webp",
      badge: "-22% OFF",
      variants: {
        "200g": { price: 1399, mrp: 1800, discount: "22% off" },
        "400g": { price: 2599, mrp: 3600, discount: "28% off" },
        "1kg": { price: 5170, mrp: 7000, discount: "26% off" },
        "2kg": { price: 9999, mrp: 14000, discount: "29% off" }
      }
    },
    {
      id: "almonds-mamra-medium",
      name: "Almonds Mamra Medium",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Medium-sized Mambra almonds offering a balanced crunch and rich nutty flavor.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/almonds-mambra-medium-190587.webp",
      badge: "-14% OFF",
      variants: {
        "200g": { price: 1199, mrp: 1393, discount: "14% off" },
        "400g": { price: 2299, mrp: 2900, discount: "21% off" },
        "1kg": { price: 4599, mrp: 6000, discount: "23% off" },
        "2kg": { price: 8999, mrp: 10977, discount: "18% off" }
      }
    },
    {
      id: "cashew-jumbo",
      name: "Cashew Jumbo",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Large, premium cashews with a rich buttery taste and satisfying crunch.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/307d6a7f-38b9-4cd9-95d1-d06429a5e8bc/1785561583234_0.webp",
      badge: "-20% OFF",
      variants: {
        "200g": { price: 399, mrp: 500, discount: "20% off" },
        "400g": { price: 799, mrp: 1000, discount: "20% off" },
        "1kg": { price: 1999, mrp: 2500, discount: "20% off" },
        "2kg": { price: 3999, mrp: 5000, discount: "20% off" }
      }
    },
    {
      id: "cashew-medium",
      name: "Cashew Medium",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Medium-sized cashews ideal for cooking, snacking, and desserts.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/307d6a7f-38b9-4cd9-95d1-d06429a5e8bc/1785561583234_0.webp",
      badge: "-15% OFF",
      variants: {
        "200g": { price: 340, mrp: 400, discount: "15% off" },
        "400g": { price: 599, mrp: 800, discount: "25% off" },
        "1kg": { price: 1468, mrp: 2000, discount: "27% off" },
        "2kg": { price: 2999, mrp: 4000, discount: "25% off" }
      }
    },
    {
      id: "cashew-regular",
      name: "Cashew Regular",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Medium-sized cashews ideal for cooking, snacking, and desserts.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/307d6a7f-38b9-4cd9-95d1-d06429a5e8bc/1785561583234_0.webp",
      badge: "-7% OFF",
      variants: {
        "200g": { price: 280, mrp: 300, discount: "7% off" },
        "400g": { price: 549, mrp: 600, discount: "8% off" },
        "1kg": { price: 1399, mrp: 1600, discount: "13% off" },
        "2kg": { price: 2899, mrp: 3191, discount: "9% off" }
      }
    },
    {
      id: "walnut-giri",
      name: "Walnut Giri",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Premium walnut kernels with a rich, earthy taste and brain-boosting nutrients.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/walnut-giri-331613.webp",
      badge: "-38% OFF",
      variants: {
        "200g": { price: 499, mrp: 800, discount: "38% off" },
        "400g": { price: 949, mrp: 1600, discount: "41% off" },
        "1kg": { price: 2299, mrp: 4000, discount: "43% off" },
        "2kg": { price: 4499, mrp: 8000, discount: "44% off" }
      }
    },
    {
      id: "pecan-nuts",
      name: "Pecan Nuts",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Premium pecan nuts with a soft crunch and naturally sweet, buttery taste.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/426e2e8c-73cb-4bb5-a1ff-94a2bb4f6a55/1786191573977_0.webp",
      badge: "-42% OFF",
      variants: {
        "200g": { price: 699, mrp: 1200, discount: "42% off" },
        "400g": { price: 1299, mrp: 2000, discount: "35% off" },
        "1kg": { price: 3199, mrp: 4500, discount: "29% off" },
        "2kg": { price: 6299, mrp: 8000, discount: "21% off" }
      }
    },
    {
      id: "brazil-nut",
      name: "Brazil Nut",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Creamy, buttery Brazil nuts packed with selenium and healthy fats.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/541f0cc3-a786-49dc-b9b9-7dd1326b823e/1786190030595_0.webp",
      badge: "-20% OFF",
      variants: {
        "200g": { price: 799, mrp: 999, discount: "20% off" },
        "400g": { price: 1599, mrp: 1999, discount: "20% off" },
        "1kg": { price: 3999, mrp: 6000, discount: "33% off" },
        "2kg": { price: 7999, mrp: 9999, discount: "20% off" }
      }
    },
    {
      id: "macadamia",
      name: "Macadamia",
      category: "nuts",
      rating: 5,
      reviewCount: "1,256",
      description: "Luxuriously creamy macadamia nuts with a mild, buttery flavor.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/438f3550-f695-4ecf-b42e-544e9824a62d/1785560888990_0.webp",
      badge: "-24% OFF",
      variants: {
        "200g": { price: 759, mrp: 1000, discount: "24% off" },
        "400g": { price: 1499, mrp: 1800, discount: "17% off" },
        "1kg": { price: 3599, mrp: 4500, discount: "20% off" },
        "2kg": { price: 6999, mrp: 8000, discount: "13% off" }
      }
    },
    {
      id: "afghani-raisin",
      name: "Afghani Raisin",
      category: "dryfruits",
      rating: 5,
      reviewCount: "1,256",
      description: "Premium sun-dried raisins with a rich, naturally sweet flavor and soft chewy texture.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/e8db2e51-efd7-434a-918a-04dbe40d22a6/1786189494484_0.webp",
      badge: "-33% OFF",
      variants: {
        "200g": { price: 400, mrp: 600, discount: "33% off" },
        "400g": { price: 699, mrp: 999, discount: "30% off" },
        "1kg": { price: 1799, mrp: 2000, discount: "10% off" },
        "2kg": { price: 3400, mrp: 4000, discount: "15% off" }
      }
    },
    {
      id: "indian-long-raisin",
      name: "Indian Long Raisin",
      category: "dryfruits",
      rating: 5,
      reviewCount: "1,256",
      description: "Naturally elongated Indian raisins with deep sweetness and chewy texture.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/indian-long-raisin-845906.webp",
      badge: "-30% OFF",
      variants: {
        "200g": { price: 210, mrp: 299, discount: "30% off" },
        "400g": { price: 399, mrp: 599, discount: "33% off" },
        "1kg": { price: 999, mrp: 1500, discount: "33% off" },
        "2kg": { price: 1998, mrp: 2500, discount: "20% off" }
      }
    },
    {
      id: "basil-seeds",
      name: "Basil Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "2,300",
      description: "Naturally sourced basil seeds that swell when soaked, refreshing and nutrient-rich.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/852d7d16-f022-4d14-920f-4d7cbca77c24/1785561238271_0.webp",
      badge: "-40% OFF",
      variants: {
        "200g": { price: 149, mrp: 250, discount: "40% off" },
        "400g": { price: 299, mrp: 500, discount: "40% off" },
        "1kg": { price: 549, mrp: 999, discount: "45% off" },
        "2kg": { price: 1099, mrp: 1600, discount: "31% off" }
      }
    },
    {
      id: "chia-seeds",
      name: "Chia Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "3,300",
      description: "Tiny nutrient-dense chia seeds rich in fiber, omega-3, and plant protein.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/chia-seeds-901440.webp",
      badge: "-20% OFF",
      variants: {
        "200g": { price: 159, mrp: 200, discount: "20% off" },
        "400g": { price: 319, mrp: 400, discount: "20% off" },
        "1kg": { price: 799, mrp: 1000, discount: "20% off" },
        "2kg": { price: 1599, mrp: 2000, discount: "20% off" }
      }
    },
    {
      id: "flax-seed",
      name: "Flax Seed",
      category: "seeds",
      rating: 5,
      reviewCount: "1,200",
      description: "Natural roasted-ready flax seeds rich in plant Omega-3, dietary fiber, and antioxidants.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/flax-seed-398397.webp",
      badge: "-26% OFF",
      variants: {
        "200g": { price: 149, mrp: 200, discount: "26% off" },
        "400g": { price: 289, mrp: 400, discount: "28% off" },
        "1kg": { price: 699, mrp: 1000, discount: "30% off" },
        "2kg": { price: 1349, mrp: 2000, discount: "33% off" }
      }
    },
    {
      id: "melon-seeds",
      name: "Melon Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "2,300",
      description: "Light, crunchy melon seeds rich in plant protein and minerals.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/melon-seeds-502391.webp",
      badge: "-17% OFF",
      variants: {
        "200g": { price: 289, mrp: 350, discount: "17% off" },
        "400g": { price: 569, mrp: 750, discount: "24% off" },
        "1kg": { price: 1399, mrp: 1800, discount: "22% off" },
        "2kg": { price: 2699, mrp: 3200, discount: "16% off" }
      }
    },
    {
      id: "pumpkin-seeds",
      name: "Pumpkin Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "2,200",
      description: "Superfood green pumpkin seeds rich in zinc, magnesium, and plant-based protein.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/pumpkin-seeds-990462.webp",
      badge: "-45% OFF",
      variants: {
        "200g": { price: 220, mrp: 400, discount: "45% off" },
        "400g": { price: 419, mrp: 800, discount: "48% off" },
        "1kg": { price: 999, mrp: 1400, discount: "29% off" },
        "2kg": { price: 1899, mrp: 2500, discount: "24% off" }
      }
    },
    {
      id: "sunflower-seeds",
      name: "Sunflower Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "800",
      description: "Light and crispy sunflower seeds with a mild nutty flavor.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/sunflower-seeds-160791.webp",
      badge: "-26% OFF",
      variants: {
        "200g": { price: 149, mrp: 200, discount: "26% off" },
        "400g": { price: 279, mrp: 400, discount: "30% off" },
        "1kg": { price: 689, mrp: 800, discount: "14% off" },
        "2kg": { price: 1349, mrp: 1600, discount: "16% off" }
      }
    },
    {
      id: "watermelon-seeds",
      name: "Watermelon Seeds",
      category: "seeds",
      rating: 5,
      reviewCount: "1,300",
      description: "Crunchy watermelon seeds rich in protein, minerals, and healthy fats.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/watermelon-seeds-950215.webp",
      badge: "-12% OFF",
      variants: {
        "200g": { price: 219, mrp: 250, discount: "12% off" },
        "400g": { price: 429, mrp: 500, discount: "14% off" },
        "1kg": { price: 999, mrp: 1250, discount: "20% off" },
        "2kg": { price: 1899, mrp: 2500, discount: "24% off" }
      }
    },
    {
      id: "blueberry-dried",
      name: "Blueberry Dried",
      category: "berries",
      rating: 5,
      reviewCount: "1,600",
      description: "Soft, chewy dried blueberries with a tangy-sweet taste and antioxidant benefits.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/5e613c49-d332-4b18-bcbf-fb571751da50/1785557246870_2.webp",
      badge: "-56% OFF",
      variants: {
        "200g": { price: 399, mrp: 900, discount: "56% off" },
        "400g": { price: 789, mrp: 1200, discount: "34% off" },
        "1kg": { price: 1899, mrp: 2400, discount: "21% off" },
        "2kg": { price: 3799, mrp: 4500, discount: "16% off" }
      }
    },
    {
      id: "cranberry-dried",
      name: "Cranberry Dried",
      category: "berries",
      rating: 5,
      reviewCount: "1,300",
      description: "Sweet and slightly tart dried cranberries, perfect for snacking and baking.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/cranberry-dried-509203.webp",
      badge: "-43% OFF",
      variants: {
        "200g": { price: 229, mrp: 400, discount: "43% off" },
        "400g": { price: 449, mrp: 800, discount: "44% off" },
        "1kg": { price: 1099, mrp: 1600, discount: "31% off" },
        "2kg": { price: 2149, mrp: 3000, discount: "28% off" }
      }
    },
    {
      id: "6-part-gift-box",
      name: "6-Part Gift Box",
      category: "hampers",
      rating: 5,
      reviewCount: "1,900",
      description: "6-Grid Box (1.2kg) • Almonds, Raisins, Cashews, Pistachios, Apricot, Custom.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/6-part-gift-box-077025.webp",
      badge: "-10% OFF",
      variants: {
        "Option A (Healthy Mix)": { price: 1899, mrp: 2099, discount: "10% off" },
        "Option B (Cranberry)": { price: 1899, mrp: 2099, discount: "10% off" },
        "Option C (Protein Beans)": { price: 1899, mrp: 2099, discount: "10% off" }
      }
    },
    {
      id: "8-part-gift-box",
      name: "8-Part Gift Box",
      category: "hampers",
      rating: 5,
      reviewCount: "1,200",
      description: "8-Grid Box (1kg) • Almonds, Raisins, Pistachios, Cashews, Apricot, Walnut Giri, Cranberry.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/8-part-gift-box-006974.webp",
      badge: "-10% OFF",
      variants: {
        "Option A (Healthy Mix)": { price: 1799, mrp: 1999, discount: "10% off" },
        "Option B (Dates Kami)": { price: 1799, mrp: 1999, discount: "10% off" },
        "Option C (Raisin Munakka)": { price: 1799, mrp: 1999, discount: "10% off" },
        "Option D (Protein Beans)": { price: 1799, mrp: 1999, discount: "10% off" }
      }
    },
    {
      id: "gift-box-10-x-10-pink",
      name: "Gift Box 10 x 10 Pink",
      category: "hampers",
      rating: 5,
      reviewCount: "1,256",
      description: "Premium Gift Box (300g) • Almond, Pistachio, Cashew, Raisin.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/10-x-10-gift-box-red-662539.webp",
      badge: "-25% OFF",
      variants: {
        "300g": { price: 599, mrp: 799, discount: "25% off" }
      }
    },
    {
      id: "gift-box-10-x-10-red",
      name: "Gift Box 10 x 10 Red",
      category: "hampers",
      rating: 5,
      reviewCount: "1,256",
      description: "Premium Gift Box (300g) • Almond, Pistachio, Raisin, Cashew.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/gift-box-10-x-10-red-377658.webp",
      badge: "-22% OFF",
      variants: {
        "300g": { price: 699, mrp: 899, discount: "22% off" }
      }
    },
    {
      id: "magnetic-gift-box-blue",
      name: "Magnetic Gift Box Blue",
      category: "hampers",
      rating: 5,
      reviewCount: "2,000",
      description: "Premium Gift Box (600g) • Almond, Cashew, Pistachio, Raisin.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/magnetic-gift-box-blue-926642.webp",
      badge: "-13% OFF",
      variants: {
        "600g": { price: 1299, mrp: 1499, discount: "13% off" }
      }
    },
    {
      id: "magnetic-gift-box-cream",
      name: "Magnetic Gift Box Cream",
      category: "hampers",
      rating: 5,
      reviewCount: "1,700",
      description: "Magnetic Box (600g) • Almonds, Cashews, Pistachios, Raisins.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/magnetic-gift-box-cream-249916.webp",
      badge: "-13% OFF",
      variants: {
        "600g": { price: 1299, mrp: 1499, discount: "13% off" }
      }
    },
    {
      id: "magnetic-gift-box-pink",
      name: "Magnetic Gift Box Pink",
      category: "hampers",
      rating: 5,
      reviewCount: "2,300",
      description: "Magnetic Box (600g) • Almonds, Cashews, Healthy Mix, Raisins.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/magnetic-gift-box-pink-409978.webp",
      badge: "-13% OFF",
      variants: {
        "600g": { price: 1299, mrp: 1499, discount: "13% off" }
      }
    },
    {
      id: "mdf-3-jar-gift-box-pink",
      name: "MDF 3-Jar Gift Box Pink",
      category: "hampers",
      rating: 5,
      reviewCount: "700",
      description: "Premium Gift Box (600g) • Almond, Pistachio, Cashew.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-3-jar-gift-box-pink-196513.webp",
      badge: "-14% OFF",
      variants: {
        "600g": { price: 1199, mrp: 1399, discount: "14% off" }
      }
    },
    {
      id: "mdf-3-jar-gift-box-white",
      name: "MDF 3-JAR Gift Box White",
      category: "hampers",
      rating: 5,
      reviewCount: "1,256",
      description: "This curated Premium Gift Hamper features a wholesome assortment of Dry Fruits.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-3-jar-gift-box-231226.webp",
      badge: "-14% OFF",
      variants: {
        "600g": { price: 1199, mrp: 1399, discount: "14% off" }
      }
    },
    {
      id: "mdf-4-jar-gift-box-blue-peacock",
      name: "MDF 4-Jar Gift Box Blue Peacock",
      category: "hampers",
      rating: 5,
      reviewCount: "1,100",
      description: "MDF Box (800g) • Almonds, Walnut Giri, Cashews, Raisins.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-4-jar-gift-box-blue-peacock-625841.webp",
      badge: "-11% OFF",
      variants: {
        "800g": { price: 1699, mrp: 1899, discount: "11% off" }
      }
    },
    {
      id: "mdf-4-jar-gift-box-traditional-green",
      name: "MDF 4-Jar Gift Box Traditional Green",
      category: "hampers",
      rating: 5,
      reviewCount: "1,300",
      description: "MDF Box (800g) • Almonds, Pistachios, Raisins, Cashews.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-4-jar-gift-box-traditional-green-077827.webp",
      badge: "-11% OFF",
      variants: {
        "800g": { price: 1699, mrp: 1899, discount: "11% off" }
      }
    },
    {
      id: "mdf-4-jar-gift-box-white-lotus",
      name: "MDF 4-JAR Gift Box White Lotus",
      category: "hampers",
      rating: 5,
      reviewCount: "2,500",
      description: "MDF Box (800g) • Almonds, Blueberry, Cashews, Raisins.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-4-jar-gift-box-white-lotus-987048.webp",
      badge: "-11% OFF",
      variants: {
        "800g": { price: 1699, mrp: 1899, discount: "11% off" }
      }
    },
    {
      id: "mdf-4-jar-gift-box-wooden-heritage",
      name: "MDF 4-Jar Gift Box Wooden Heritage",
      category: "hampers",
      rating: 5,
      reviewCount: "1,400",
      description: "MDF Box (800g) • Almonds, Raisins, Cashews, Panchratan.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-4-jar-gift-box-wooden-331192.webp",
      badge: "-11% OFF",
      variants: {
        "800g": { price: 1699, mrp: 1899, discount: "11% off" }
      }
    },
    {
      id: "mdf-6-jar-gift-box",
      name: "MDF 6-JAR Gift Box Blue",
      category: "hampers",
      rating: 5,
      reviewCount: "2,000",
      description: "MDF Trunk (1.2kg) • Almonds, Cashews, Pistachios, Raisins, Apricot, Walnut Giri.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-6-jar-gift-box-blue-925335.webp",
      badge: "-8% OFF",
      variants: {
        "1.2kg": { price: 2299, mrp: 2499, discount: "8% off" }
      }
    },
    {
      id: "mdf-6-jar-gift-box-white",
      name: "MDF 6-JAR Gift Box White",
      category: "hampers",
      rating: 5,
      reviewCount: "1,100",
      description: "MDF Trunk (1.2kg) • Almonds, Raisins, Pistachios, Cashews, Apricot, Healthy Mix.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/mdf-6-jar-gift-box-white-542459.webp",
      badge: "-8% OFF",
      variants: {
        "1.2kg": { price: 2299, mrp: 2499, discount: "8% off" }
      }
    },
    {
      id: "berry-raisin-delight-combo-kit",
      name: "Berry & Raisin Delight Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "2,000",
      description: "A premium blend of crunchy walnut, rich berries and naturally sweet raisins, carefully selected for a delicious mix of flavours and textures.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/berry-raisin-delight-combo-kit-076541.webp",
      badge: "-18% OFF",
      variants: {
        "1kg": { price: 1799, mrp: 2199, discount: "18% off" }
      }
    },
    {
      id: "cashew-berry-indulgence-combo",
      name: "Cashew & Berry Indulgence Combo",
      category: "combos",
      rating: 5,
      reviewCount: "2,400",
      description: "Jumbo cashews and California almonds meet luscious berries and premium raisins in a rich, indulgent dry fruit selection.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/cashew-berry-indulgence-combo-235593.webp",
      badge: "-23% OFF",
      variants: {
        "1kg": { price: 1699, mrp: 2199, discount: "23% off" }
      }
    },
    {
      id: "classic-5-seed-combo-kit",
      name: "Classic 5 Seed Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "2,300",
      description: "A wholesome assortment of five favourite seeds, carefully selected to bring variety, crunch and natural goodness to your everyday snacking.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/classic-5-seed-combo-kit-283479.webp",
      badge: "-23% OFF",
      variants: {
        "1kg": { price: 999, mrp: 1299, discount: "23% off" }
      }
    },
    {
      id: "daily-5-super-seeds-combo-kit",
      name: "Daily 5 Super Seeds Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "700",
      description: "A versatile five-seed assortment bringing together chia, flax, pumpkin, sunflower and basil seeds for everyday mindful snacking.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/daily-5-super-seeds-combo-kit-923363.webp",
      badge: "-20% OFF",
      variants: {
        "1kg": { price: 799, mrp: 999, discount: "20% off" }
      }
    },
    {
      id: "gourmet-5-nut-selection-combo-kit",
      name: "Gourmet 5-Nut Selection Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "600",
      description: "An exquisite selection of gourmet nuts featuring Mamra almonds, Iranian pistachios, macadamias, hazelnuts and cashews.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/gourmet-5-nut-selection-combo-kit-281926.webp",
      badge: "-17% OFF",
      variants: {
        "1kg": { price: 2499, mrp: 3000, discount: "17% off" }
      }
    },
    {
      id: "gourmet-nut-pecan-combo-kit",
      name: "Gourmet Nut & Pecan Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "2,100",
      description: "A refined mix of creamy macadamias, Mamra almonds, walnuts, pecans and cashews, crafted for a rich and satisfying snacking experience.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/gourmet-nut-pecan-combo-kit-822976.webp",
      badge: "-14% OFF",
      variants: {
        "1kg": { price: 3599, mrp: 4200, discount: "14% off" }
      }
    },
    {
      id: "royal-5-nut-selection-combo-kit",
      name: "Royal 5-Nut Selection Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "1,600",
      description: "A rich five-nut assortment combining Mamra almonds, Brazil nuts, walnuts, pecans and premium cashews for a beautifully balanced crunch.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/royal-5-nut-selection-combo-kit-525964.webp",
      badge: "-18% OFF",
      variants: {
        "1kg": { price: 3300, mrp: 4000, discount: "18% off" }
      }
    },
    {
      id: "signature-5-nut-selection-combo-kit",
      name: "Signature 5-Nut Selection Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "1,700",
      description: "A thoughtfully balanced selection of five premium nuts, bringing together cashews, almonds, walnuts, pistachios and Brazil nuts.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/signature-5-nut-selection-combo-kit-115131.webp",
      badge: "-17% OFF",
      variants: {
        "1kg": { price: 2499, mrp: 3000, discount: "17% off" }
      }
    },
    {
      id: "ultimate-almond-nuts-combo-kit",
      name: "Ultimate Almond & Nuts Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "1,200",
      description: "An indulgent assortment of jumbo cashews, premium pistachios, hazelnuts and two distinctive varieties of almonds.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/ultimate-almond-nuts-combo-kit-688304.webp",
      badge: "-18% OFF",
      variants: {
        "1kg": { price: 3300, mrp: 4000, discount: "18% off" }
      }
    },
    {
      id: "wellness-5-seed-combo-kit",
      name: "Wellness 5 Seed Combo Kit",
      category: "combos",
      rating: 5,
      reviewCount: "2,300",
      description: "A thoughtfully curated blend of five popular seeds, offering a delicious variety of textures and natural goodness for everyday routines.",
      img: "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/wellness-5-seed-combo-kit-082910.webp",
      badge: "-25% OFF",
      variants: {
        "1kg": { price: 899, mrp: 1199, discount: "25% off" }
      }
    }
  ];

  // Aliases so existing Hero / UFO / Gifting quick-add buttons map cleanly to live catalog items
  const idAliases = {
    'gourmet-cashews': 'cashew-jumbo',
    'premium-almonds': 'almonds-california',
    'afghani-raisins': 'afghani-raisin',
    'dried-berries': 'blueberry-dried',
    'luxury-gift-hamper': 'mdf-6-jar-gift-box',
    'corporate-gift-box': '6-part-gift-box'
  };

  // Fallback item strictly for legacy Hero quick-add button outside #shop
  const legacyQuickAddItems = {
    'imported-dates': {
      id: 'imported-dates',
      name: 'Imported Medjool Dates',
      category: 'dates',
      rating: 5,
      reviewCount: '2,900',
      description: 'Soft, moist, caramel-like royal dates imported from premier desert palm groves.',
      img: 'assets/cat_dates.webp',
      badge: '-33% OFF',
      variants: {
        '200g': { price: 299, mrp: 450, discount: '33% off' }
      }
    }
  };

  // Selected weight/option cache per product in catalog
  const selectedWeights = {};
  products.forEach(p => {
    const keys = Object.keys(p.variants);
    selectedWeights[p.id] = keys[0] || '200g';
  });

  /* --------------------------------------------------------------------------
     2. CART STATE & LOCALSTORAGE
     -------------------------------------------------------------------------- */
  let cart = [];
  try {
    const saved = localStorage.getItem('dff_cart_items_v1');
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem('dff_cart_items_v1', JSON.stringify(cart));
    } catch (e) {}
    updateCartUI();
  }

  function addToCart(productId, weight = '200g') {
    const resolvedId = idAliases[productId] || productId;
    const prod = products.find(p => p.id === resolvedId) || legacyQuickAddItems[resolvedId];
    if (!prod) return;

    const variantKeys = Object.keys(prod.variants);
    const effectiveWeight = prod.variants[weight] ? weight : (variantKeys[0] || weight);
    const variant = prod.variants[effectiveWeight];
    const existing = cart.find(item => item.id === prod.id && item.weight === effectiveWeight);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: prod.id,
        name: prod.name,
        price: variant.price,
        mrp: variant.mrp,
        img: prod.img,
        weight: effectiveWeight,
        qty: 1
      });
    }

    saveCart();
    showToast(`Added ${prod.name} (${effectiveWeight}) to your bag!`);
    openCart();
  }

  function updateItemQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
  }

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const navCount = document.getElementById('navCartCount');
    if (navCount) {
      navCount.textContent = totalCount;
      if (totalCount > 0) navCount.classList.remove('is-empty');
      else navCount.classList.add('is-empty');
    }

    const mobCartBadge = document.getElementById('mobCartBadge');
    if (mobCartBadge) {
      mobCartBadge.textContent = totalCount;
      mobCartBadge.style.display = totalCount > 0 ? 'flex' : 'none';
    }

    const drawerCounts = document.querySelectorAll('.drawer-cart-count');
    drawerCounts.forEach(el => el.textContent = totalCount);

    const totalValEl = document.getElementById('cartTotalVal');
    if (totalValEl) totalValEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    const listEl = document.getElementById('cartItemsList');
    if (listEl) {
      if (cart.length === 0) {
        listEl.innerHTML = `
          <div style="text-align:center;padding:48px 16px;color:var(--cream-dim);">
            <div style="font-size:3rem;margin-bottom:12px;">🌾</div>
            <p style="font-family:var(--font-display);font-size:1.6rem;color:var(--cream);margin-bottom:6px;">Your Nutrition Bag is Empty</p>
            <p style="font-size:0.9rem;">Fresh dry fruits & nuts await. Browse our store to order.</p>
          </div>
        `;
      } else {
        listEl.innerHTML = cart.map((item, idx) => `
          <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item__info">
              <div class="cart-item__name">${item.name}</div>
              <div class="cart-item__weight">Pack Size: ${item.weight}</div>
              <div class="cart-item__price">₹${item.price.toLocaleString('en-IN')} each</div>
            </div>
            <div class="cart-item__stepper">
              <button type="button" class="cart-item__btn" onclick="window.DFF.updateQty(${idx}, -1)">−</button>
              <span style="font-family:var(--font-mono);font-size:0.9rem;padding:0 4px;">${item.qty}</span>
              <button type="button" class="cart-item__btn" onclick="window.DFF.updateQty(${idx}, 1)">+</button>
            </div>
          </div>
        `).join('');
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. NAVIGATION CONTROLLER
     -------------------------------------------------------------------------- */
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const underlayNav = document.getElementById('underlayNav');

  function toggleMenu() {
    const isOpen = document.body.getAttribute('data-menu-status') === 'open';
    if (isOpen) {
      document.body.setAttribute('data-menu-status', 'closed');
      if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      document.body.setAttribute('data-menu-status', 'open');
      if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'true');
    }
  }

  function closeMenu() {
    document.body.setAttribute('data-menu-status', 'closed');
    if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuToggleBtn) menuToggleBtn.addEventListener('click', toggleMenu);

  document.querySelectorAll('.nav-menu-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* --------------------------------------------------------------------------
     4. CART DRAWER & OVERLAY
     -------------------------------------------------------------------------- */
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartOverlay = document.getElementById('cartOverlay');
  const menuDrawerCartBtn = document.getElementById('menuDrawerCartBtn');

  function openCart() {
    closeMenu();
    document.body.setAttribute('data-cart-status', 'open');
  }

  function closeCart() {
    document.body.setAttribute('data-cart-status', 'closed');
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (menuDrawerCartBtn) menuDrawerCartBtn.addEventListener('click', openCart);
  const mobNavCart = document.getElementById('mobNavCart');
  if (mobNavCart) mobNavCart.addEventListener('click', openCart);

  /* --------------------------------------------------------------------------
     5. HERO 3-TRIO SHOWCASE SWITCHER
     -------------------------------------------------------------------------- */
  const trioTabs = document.querySelectorAll('.hero__trio-tab');
  const trios = [
    document.getElementById('heroTrio0'),
    document.getElementById('heroTrio1'),
    document.getElementById('heroTrio2')
  ];

  trioTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-trio'), 10);
      trioTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      trios.forEach((trio, i) => {
        if (trio) {
          if (i === idx) trio.classList.add('is-active');
          else trio.classList.remove('is-active');
        }
      });
    });
  });

  document.querySelectorAll('.quick-add-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const pId = trigger.getAttribute('data-product');
      addToCart(pId, '200g');
    });
  });

  /* --------------------------------------------------------------------------
     6. UFO TRACTOR BEAM CAROUSEL
     -------------------------------------------------------------------------- */
  const ufoBags = document.querySelectorAll('.ufo__bag');
  const ufoPrevBtn = document.getElementById('ufoPrevBtn');
  const ufoNextBtn = document.getElementById('ufoNextBtn');
  const ufoTitle = document.getElementById('ufoTitle');
  const ufoPriceRow = document.getElementById('ufoPriceRow');
  const ufoNotes = document.getElementById('ufoNotes');
  const ufoAddBtn = document.getElementById('ufoAddBtn');

  let currentUfoIndex = 0;
  const totalUfoBags = ufoBags.length;

  function updateUfoStage(newIndex) {
    currentUfoIndex = (newIndex + totalUfoBags) % totalUfoBags;

    ufoBags.forEach((bag, i) => {
      bag.className = 'ufo__bag';
      if (i === currentUfoIndex) {
        bag.classList.add('is-active');
      } else if (i === (currentUfoIndex - 1 + totalUfoBags) % totalUfoBags) {
        bag.classList.add('is-prev');
      } else if (i === (currentUfoIndex + 1) % totalUfoBags) {
        bag.classList.add('is-next');
      }
    });

    const activeBag = ufoBags[currentUfoIndex];
    if (activeBag) {
      const name = activeBag.getAttribute('data-name');
      const price = activeBag.getAttribute('data-price');
      const mrp = activeBag.getAttribute('data-mrp');
      const notesArr = (activeBag.getAttribute('data-notes') || '').split('·').map(s => s.trim());

      if (ufoTitle) ufoTitle.textContent = name;
      if (ufoPriceRow) {
        const discount = Math.round(((mrp - price) / mrp) * 100);
        ufoPriceRow.innerHTML = `
          <span style="color:var(--ac);font-weight:800;font-size:1.6rem;">₹${price}</span>
          <span style="text-decoration:line-through;color:rgba(250,247,242,0.4);margin-left:8px;">₹${mrp}</span>
          <span style="color:#ff5252;font-weight:700;margin-left:8px;">${discount}% OFF (200g Pack)</span>
        `;
      }
      if (ufoAddBtn) ufoAddBtn.innerHTML = `<span>+ Add To Cart (₹${price})</span>`;

      if (ufoNotes) {
        ufoNotes.innerHTML = notesArr.map(n => `
          <span class="ufo__note">🍃 ${n}</span>
        `).join('');
      }
    }
  }

  if (ufoPrevBtn) ufoPrevBtn.addEventListener('click', () => updateUfoStage(currentUfoIndex - 1));
  if (ufoNextBtn) ufoNextBtn.addEventListener('click', () => updateUfoStage(currentUfoIndex + 1));

  ufoBags.forEach((bag, i) => {
    bag.addEventListener('click', () => {
      if (i !== currentUfoIndex) updateUfoStage(i);
    });
  });

  if (ufoAddBtn) {
    ufoAddBtn.addEventListener('click', () => {
      const activeBag = ufoBags[currentUfoIndex];
      if (activeBag) {
        const pId = activeBag.getAttribute('data-id');
        addToCart(pId, '200g');
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. PRODUCT CATALOG & DYNAMIC PACK SELECTOR
     -------------------------------------------------------------------------- */
  const productsGrid = document.getElementById('productsGrid');
  const filterBtns = document.querySelectorAll('.shop-filter-btn');

  let currentSearchQuery = '';

  const searchSynonyms = {
    'badam': ['almond', 'mamra', 'badam', 'बादाम'],
    'बादाम': ['almond', 'mamra', 'badam', 'बादाम'],
    'kaju': ['cashew', 'kaju', 'काजू'],
    'काजू': ['cashew', 'kaju', 'काजू'],
    'pista': ['pistachio', 'akhabri', 'iranian', 'pista', 'पिस्ता'],
    'पिस्ता': ['pistachio', 'akhabri', 'iranian', 'pista', 'पिस्ता'],
    'akhrot': ['walnut', 'akhrot', 'अखरोट'],
    'अखरोट': ['walnut', 'akhrot', 'अखरोट'],
    'khajoor': ['date', 'khajoor', 'खजूर', 'dates kami'],
    'खजूर': ['date', 'khajoor', 'खजूर', 'dates kami'],
    'kishmish': ['raisin', 'munakka', 'kishmish', 'किशमिश'],
    'किशमिश': ['raisin', 'munakka', 'kishmish', 'किशमिश'],
    'alsi': ['flax', 'alsi', 'अलसी'],
    'sabja': ['basil', 'sabja', 'सब्जा'],
    'seed': ['seed', 'pumpkin', 'melon', 'watermelon', 'sunflower', 'chia', 'flax', 'basil', 'बीज'],
    'बीज': ['seed', 'pumpkin', 'melon', 'watermelon', 'sunflower', 'chia', 'flax', 'basil', 'बीज'],
    'berry': ['berry', 'berries', 'blueberry', 'cranberry'],
    'combo': ['combo', 'kit', 'selection'],
    'gift': ['hamper', 'box', 'gift', 'mdf', 'magnetic', 'trunk', 'jar', 'गिफ्ट', 'बॉक्स'],
    'hamper': ['hamper', 'box', 'gift', 'mdf', 'magnetic', 'trunk', 'jar', 'गिफ्ट', 'बॉक्स'],
    'गिफ्ट': ['hamper', 'box', 'gift', 'mdf', 'magnetic', 'trunk', 'jar', 'गिफ्ट', 'बॉक्स']
  };

  function escHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let currentLang = 'en';

  function escAttr(str) {
    return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function renderProducts(filter = 'all', searchQuery = '') {
    if (!productsGrid) return;

    let filtered = products;
    if (filter !== 'all') {
      filtered = products.filter(p => p.category === filter);
    }
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      
      let searchTerms = [q];
      for (const [key, terms] of Object.entries(searchSynonyms)) {
        if (q.includes(key)) {
          searchTerms = searchTerms.concat(terms);
        }
      }

      filtered = filtered.filter(p => {
        const pName = p.name.toLowerCase();
        const pDesc = p.description.toLowerCase();
        const pCat = p.category.toLowerCase();
        const pVars = Object.keys(p.variants).join(' ').toLowerCase();
        return searchTerms.some(term => pName.includes(term) || pDesc.includes(term) || pCat.includes(term) || pVars.includes(term));
      });
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--cream-dim);">
          <div style="font-size:3rem;margin-bottom:12px;">🔍</div>
          <h3 style="font-family:var(--font-serif);font-size:1.8rem;color:#fff;margin-bottom:8px;">No Products Found${searchQuery ? ` for "${escHtml(searchQuery)}"` : ''}</h3>
          <p style="font-size:0.9rem;">Showing 0 products. Tap below to see all ${products.length} items.</p>
          <button type="button" class="button-039" style="margin-top:16px;padding:10px 20px;" onclick="window.DFF.clearSearch()">
            <span>Show All ${products.length} Products</span>
          </button>
        </div>
      `;
      return;
    }

    productsGrid.innerHTML = filtered.map(p => {
      const weightKeys = Object.keys(p.variants);
      const currentWeight = p.variants[selectedWeights[p.id]] ? selectedWeights[p.id] : weightKeys[0];
      const variant = p.variants[currentWeight];
      const pct = variant.mrp > variant.price ? Math.round(((variant.mrp - variant.price) / variant.mrp) * 100) : 0;
      const badgeLabel = pct > 0 ? `-${pct}% OFF` : p.badge;

      const hasLongLabel = weightKeys.some(w => w.length > 8);
      const cols = hasLongLabel ? Math.min(weightKeys.length, 2) : Math.min(weightKeys.length, 4);
      const gridStyle = weightKeys.length === 1 && !hasLongLabel
        ? 'grid-template-columns: minmax(110px, 160px); justify-content: center;'
        : `grid-template-columns: repeat(${cols}, 1fr);`;
      const btnStyle = hasLongLabel
        ? 'font-size:0.7rem;padding:6px 6px;white-space:normal;line-height:1.25;'
        : '';

      return `
        <div class="prod-card" id="card_${p.id}">
          <span class="chip" style="position:absolute;top:16px;left:16px;font-size:0.7rem;padding:4px 10px;background:#E53935;color:#fff;border-color:#fff;z-index:2;">${badgeLabel}</span>
          <div class="prod-card__img-wrap" style="cursor:pointer;position:relative;" onclick="window.DFF.openQuickView('${escAttr(p.id)}')" title="Click for Nutrition Facts &amp; Origin">
            <img src="${p.img}" alt="${escHtml(p.name)}" loading="lazy">
            <span class="prod-card__quick-hint">Nutrition · Info</span>
          </div>
          <div style="font-size:0.75rem;color:#F3C668;margin-bottom:4px;font-weight:700;letter-spacing:1px;">
            ★★★★★ <span style="color:var(--cream-dim);letter-spacing:0;font-weight:600;">(${p.reviewCount})</span>
          </div>
          <h3 class="prod-card__title" style="cursor:pointer;" onclick="window.DFF.openQuickView('${escAttr(p.id)}')">${escHtml(p.name)}</h3>
          <div class="prod-card__notes">${escHtml(p.description)}</div>
          
          <!-- Weight / Variant selector pills -->
          <div class="prod-card__weights" style="${gridStyle}">
            ${weightKeys.map(w => `
              <button type="button" 
                class="prod-card__weight-btn ${w === currentWeight ? 'active' : ''}" 
                style="${btnStyle}"
                onclick="window.DFF.selectWeight('${escAttr(p.id)}', '${escAttr(w)}')">${escHtml(w)}</button>
            `).join('')}
          </div>

          <!-- Price row -->
          <div class="prod-card__meta">
            <div>
              <span class="prod-card__price">₹${variant.price.toLocaleString('en-IN')}</span>
              <span class="prod-card__mrp">₹${variant.mrp.toLocaleString('en-IN')}</span>
            </div>
            <span class="prod-card__discount">${variant.discount}</span>
          </div>

          <button type="button" class="button-039" style="width:100%;font-size:1.1rem;padding:12px 16px;" onclick="window.DFF.addFromCatalog('${escAttr(p.id)}')">
            <span>${currentLang === 'hi' ? '+ कार्ट में जोड़ें' : '+ Add To Cart'}</span>
          </button>
        </div>
      `;
    }).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.getAttribute('data-filter') || 'all', currentSearchQuery);
    });
  });

  /* Live Catalog Search & Google Web Speech Recognition */
  const catalogSearchInput = document.getElementById('catalogSearchInput');
  const voiceSearchBtn = document.getElementById('voiceSearchBtn');
  const voiceStatus = document.getElementById('voiceStatus');

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      const activeFilter = document.querySelector('.shop-filter-btn.active')?.getAttribute('data-filter') || 'all';
      renderProducts(activeFilter, currentSearchQuery);
    });
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (voiceSearchBtn && SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'hi-IN'; // Indian English & Hindi support

    voiceSearchBtn.addEventListener('click', () => {
      try {
        recognition.start();
        if (voiceStatus) {
          voiceStatus.style.display = 'block';
          voiceStatus.textContent = '🎙️ Listening...';
        }
        if (catalogSearchInput) {
          catalogSearchInput.placeholder = '🎙️ Listening...';
        }
        voiceSearchBtn.style.transform = 'scale(1.25)';
        voiceSearchBtn.style.color = '#ff5252';
      } catch (err) {
        console.warn('Speech error:', err);
      }
    });

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.replace(/[.,]/g, '').trim();
      if (catalogSearchInput) {
        catalogSearchInput.value = transcript;
        catalogSearchInput.placeholder = 'Search products...';
      }
      currentSearchQuery = transcript;
      if (voiceStatus) {
        voiceStatus.style.display = 'none';
      }
      voiceSearchBtn.style.transform = 'scale(1)';
      voiceSearchBtn.style.color = 'var(--ac)';
      const activeFilter = document.querySelector('.shop-filter-btn.active')?.getAttribute('data-filter') || 'all';
      renderProducts(activeFilter, currentSearchQuery);
      showToast(`Searching for "${transcript}"`);
    };

    recognition.onerror = () => {
      if (voiceStatus) {
        voiceStatus.textContent = 'Speech not detected. Tap mic again.';
        setTimeout(() => { if (voiceStatus) voiceStatus.style.display = 'none'; }, 2500);
      }
      if (catalogSearchInput) {
        catalogSearchInput.placeholder = 'Search products...';
      }
      voiceSearchBtn.style.transform = 'scale(1)';
      voiceSearchBtn.style.color = 'var(--ac)';
    };

    recognition.onend = () => {
      if (catalogSearchInput && !catalogSearchInput.value) {
        catalogSearchInput.placeholder = 'Search products...';
      }
      voiceSearchBtn.style.transform = 'scale(1)';
      voiceSearchBtn.style.color = 'var(--ac)';
    };
  } else if (voiceSearchBtn) {
    voiceSearchBtn.addEventListener('click', () => {
      showToast('Google Voice Search is active in Chrome, Edge, and Android phones!');
    });
  }

  /* Full-Site Live Language Switcher (English ⇄ हिंदी) */
  const langToggleBtn = document.getElementById('langToggleBtn');
  const currentLangLabel = document.getElementById('currentLangLabel');

  const HI_SELECTOR_MAP = [
    ['.hero__eyebrow', 'स्थापना 2010 · विश्व के सर्वश्रेष्ठ बागानों से सीधे'],
    ['.hero__title', '<span class="hero__title-script">अब ख़त्म…</span><br>मिलावटी मेवों का दौर।', true],
    ['.hero__text', 'हाथ से चुने गए प्रीमियम अखरोट, बादाम, काजू, किशमिश, सीड्स, बेरीज़ और लग्ज़री फेस्टिव हैम्पर्स। वैक्यूम-सील ताज़गी और लैब-टेस्टेड शुद्धता के साथ सीधे आपके घर तक।'],
    ['.hero__ctas a[href="#shop"] span', 'प्रीमियम रेंज खरीदें'],
    ['.hero__ctas a[href="#gifting"] span', 'कॉर्पोरेट गिफ्टिंग →'],
    ['.hero__trio-tab[data-trio="0"]', 'बादाम व नट्स (₹270+)'],
    ['.hero__trio-tab[data-trio="1"]', 'सुपर सीड्स (₹149+)'],
    ['.hero__trio-tab[data-trio="2"]', 'फेस्टिव हैम्पर्स (₹2,299)'],
    ['#reviews .section-label', 'ग्राहकों के अनुभव'],
    ['#reviews .section-title', 'परखा और सराहा गया'],
    ['#reviews .shell p', 'भारत भर के 1,00,000+ संतुष्ट परिवार Dry Fruit Farm को 4.8 / 5 स्टार रेटिंग देते हैं।'],
    ['.rvm__note', 'और 1,00,000+ से अधिक ग्राहक यही कहते हैं'],
    ['#values .section-label', 'Dry Fruit Farm ही क्यों चुनें'],
    ['#values .section-title', 'हमारी ख़ास पहचान'],
    ['#benefits .section-label', 'सेहत और ऊर्जा'],
    ['#benefits .section-title', 'रोज़ाना ड्राई फ्रूट्स के फ़ायदे'],
    ['#superfoods .section-title', 'सेहत और स्फूर्ति का असली ईंधन'],
    ['#ufoAddBtn span', '+ बैग में जोड़ें'],
    ['#gifting h2', 'लग्ज़री गिफ्ट बॉक्स और कॉर्पोरेट हैम्पर्स'],
    ['#gifting p', 'शादी, त्योहार और कॉर्पोरेट अवसरों को बनाएं यादगार — कस्टम लकड़ी के बॉक्स, जार हैम्पर्स और प्रीमियम ड्राई फ्रूट पैक के साथ।'],
    ['#gifting button span', 'लग्ज़री हैम्पर ऑर्डर करें (₹2,299)'],
    ['#shop .section-label', 'शुद्ध फार्म स्टोर'],
    ['#shop .section-title', 'पूरा कैटलॉग देखें'],
    ['#shop .shell > div:first-child p', 'ताज़ा पैक किए गए लैब-टेस्टेड नट्स, ड्राई फ्रूट्स, सीड्स, बेरीज़, गिफ्ट हैम्पर्स व कॉम्बो किट। अपनी मनपसंद पैक साइज़ चुनें।'],
    ['.shop-filter-btn[data-filter="all"]', 'सभी प्रोडक्ट्स (48)'],
    ['.shop-filter-btn[data-filter="nuts"]', 'मेवे / नट्स (12)'],
    ['.shop-filter-btn[data-filter="dryfruits"]', 'ड्राई फ्रूट्स (2)'],
    ['.shop-filter-btn[data-filter="seeds"]', 'सुपर सीड्स (7)'],
    ['.shop-filter-btn[data-filter="berries"]', 'बेरीज़ (2)'],
    ['.shop-filter-btn[data-filter="hampers"]', 'गिफ्ट हैम्पर्स (15)'],
    ['.shop-filter-btn[data-filter="combos"]', 'कॉम्बो किट्स (10)'],
    ['#story .section-label', 'हमारी विरासत'],
    ['#story .section-title', 'सीधे बागानों से। पूरी देखभाल के साथ।'],
    ['#stores .section-label', 'हमारे आउटलेट्स पर पधारें'],
    ['#stores .section-title', 'राजस्थान भर में हमारे एक्सपीरियंस स्टोर्स'],
    ['.store-filter-btn[data-store-city="all"]', 'सभी स्टोर्स (6)'],
    ['.store-filter-btn[data-store-city="jaipur"]', 'जयपुर (4)'],
    ['.store-filter-btn[data-store-city="jodhpur"]', 'जोधपुर (2)'],
    ['#instagram .section-title', 'इंस्टाग्राम पर जुड़ें'],
    ['#instagram a.button-039 span', 'इंस्टाग्राम पर फॉलो करें 📸'],
    ['.footer-payments__label', 'हम स्वीकार करते हैं'],
    ['.cart-drawer__header h3', 'आपका न्यूट्रिशन बैग'],
    ['#checkoutBtn span', 'सुरक्षित चेकआउट करें →'],
    ['#waOrderBtn span', 'WhatsApp से ऑर्डर करें 📲'],
    ['#receiptBtn span', 'रसीद प्रिंट / सेव करें 🧾'],
    ['#mobNavHome span', 'होम'],
    ['#mobNavShop span', 'शॉप'],
    ['#mobNavCart span:first-of-type', 'कार्ट'],
    ['#step2Title', 'पेमेंट का तरीका चुनें'],
    ['#step2Subtitle', '256-बिट एन्क्रिप्टेड चेकआउट · UPI, QR, COD व GST बिलिंग']
  ];

  const HI_STAT_LABELS = ['खुश ग्राहक', 'भारत भर में स्टोर्स', 'शुद्धता की गारंटी', 'गूगल वेरिफाइड रेटिंग'];
  const HI_NAV_LABELS = ['होम', 'ड्राई फ्रूट्स खरीदें', 'सुपरफूड शोकेस', 'हमारी ख़ासियत', 'लग्ज़री गिफ्ट हैम्पर्स', 'फार्म की कहानी', 'ग्राहक रिव्यू', 'रिटेल स्टोर्स'];
  const HI_HERO_CHIPS = [
    '<span class="chip__dot" style="background:#0A3B2C"></span>100% प्रमाणित प्राकृतिक',
    'ताज़ा 2026 फसल',
    'FSSAI एवं लैब टेस्टेड'
  ];

  function cacheOrig(el, isHtml) {
    if (!el) return;
    if (isHtml && el.dataset.origHtml === undefined) el.dataset.origHtml = el.innerHTML;
    if (!isHtml && el.dataset.origText === undefined) el.dataset.origText = el.textContent;
  }

  function applyLanguage(lang, silent = false) {
    currentLang = lang;
    const isHi = lang === 'hi';
    document.body.classList.toggle('lang-hi', isHi);
    document.documentElement.lang = isHi ? 'hi' : 'en';
    if (currentLangLabel) currentLangLabel.textContent = isHi ? 'EN / हिं' : 'हिं / EN';
    if (langToggleBtn) langToggleBtn.classList.toggle('is-hindi-active', isHi);

    HI_SELECTOR_MAP.forEach(([sel, hiVal, isHtml]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      cacheOrig(el, !!isHtml);
      if (isHi) {
        if (isHtml) el.innerHTML = hiVal;
        else el.textContent = hiVal;
      } else {
        if (isHtml) el.innerHTML = el.dataset.origHtml;
        else el.textContent = el.dataset.origText;
      }
    });

    document.querySelectorAll('.hero__chips .chip').forEach((chip, i) => {
      cacheOrig(chip, true);
      if (isHi && HI_HERO_CHIPS[i]) chip.innerHTML = HI_HERO_CHIPS[i];
      else chip.innerHTML = chip.dataset.origHtml;
    });

    document.querySelectorAll('.stats-grid .stat-label').forEach((lbl, i) => {
      cacheOrig(lbl, false);
      if (isHi && HI_STAT_LABELS[i]) lbl.textContent = HI_STAT_LABELS[i];
      else lbl.textContent = lbl.dataset.origText;
    });

    document.querySelectorAll('.underlay-nav__link-label').forEach((lbl, i) => {
      cacheOrig(lbl, false);
      if (isHi && HI_NAV_LABELS[i]) lbl.textContent = HI_NAV_LABELS[i];
      else lbl.textContent = lbl.dataset.origText;
    });

    if (catalogSearchInput) {
      if (catalogSearchInput.dataset.origPh === undefined) catalogSearchInput.dataset.origPh = catalogSearchInput.placeholder;
      catalogSearchInput.placeholder = isHi ? 'बादाम, काजू, पिस्ता, हैम्पर खोजें...' : catalogSearchInput.dataset.origPh;
    }

    const activeFilterBtn = document.querySelector('.shop-filter-btn.active');
    renderProducts(activeFilterBtn ? (activeFilterBtn.getAttribute('data-filter') || 'all') : 'all', currentSearchQuery);

    try { localStorage.setItem('dff_lang', lang); } catch (e) {}
    if (!silent) {
      showToast(isHi ? '🌐 भाषा: हिंदी सक्रिय की गई (Dry Fruit Farm)' : '🌐 Language: English active');
    }
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
    });
  }

  try {
    if (localStorage.getItem('dff_lang') === 'hi') {
      applyLanguage('hi', true);
    }
  } catch (e) {}

  /* --------------------------------------------------------------------------
     8. REVIEWS MARQUEE DUPLICATION FOR INFINITE LOOP
     -------------------------------------------------------------------------- */
  const reviewsTrack = document.getElementById('reviewsTrack');
  if (reviewsTrack) {
    const clone = reviewsTrack.innerHTML;
    reviewsTrack.innerHTML += clone;
  }

  /* --------------------------------------------------------------------------
     9. TOAST NOTIFICATION UTILITY
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('acToast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }
  window.showToast = showToast;

  /* --------------------------------------------------------------------------
     10. CHECKOUT & PAYMENT ENGINE (UPI, QR, COD, CARDS & 78MM RECEIPT)
     -------------------------------------------------------------------------- */
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
  const receiptBtn = document.getElementById('receiptBtn');
  const receiptModal = document.getElementById('receiptModal');
  const waOrderBtn = document.getElementById('waOrderBtn');

  const UPI_MERCHANT_ID = 'dryfruitfarm179351.rzp@rxairtel';
  const SAVED_CUST_KEY = 'dff_saved_cust_v1';
  const SAVED_ORDERS_KEY = 'dff_order_history_v1';
  let activeUpiParams = '';
  let activeTxnRef = '';
  let prepaidCouponApplied = false;
  let customerRating = 0;

  let currentOrder = null;
  let customerDetails = {
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    etaText: '3 – 5 Working Days',
    giftNote: '',
    paymentMode: 'UPI',
    utr: '',
    companyName: '',
    companyGst: '',
    selectedUpiApp: '',
    couponCode: '',
    discount: 0
  };

  function getIntegrationsConfig() {
    return (typeof window !== 'undefined' && window.DFF_INTEGRATIONS) ? window.DFF_INTEGRATIONS : {};
  }

  function evaluateIndianPincode(pinRaw) {
    const pin = String(pinRaw || '').replace(/\D/g, '');
    if (pin.length !== 6) {
      return { valid: false, etaText: '3 – 5 Working Days', message: 'Enter a valid 6-digit Indian Pincode (e.g. 302015)' };
    }
    const p3 = pin.slice(0, 3);
    const p2 = parseInt(pin.slice(0, 2), 10);
    if (p2 < 11 || p2 > 85) {
      return { valid: false, etaText: '3 – 5 Working Days', message: 'Serviceable across India (11xxxx–85xxxx Pincodes only)' };
    }
    if (p3 === '302') {
      return { valid: true, etaText: '1 – 2 Days (Jaipur Express)', message: `⚡ ${pin} · Jaipur Express Store Dispatch — Same / Next-Day Delivery` };
    }
    if (p3 === '342') {
      return { valid: true, etaText: 'Same / Next-Day (Jodhpur Hub)', message: `⚡ ${pin} · Direct from Jodhpur Orchard Flagship — Fastest Same/Next-Day` };
    }
    if (p2 >= 30 && p2 <= 34) {
      return { valid: true, etaText: '1 – 3 Working Days (Rajasthan)', message: `🚚 ${pin} · Rajasthan Priority Dispatch — Delivery in 1–3 Working Days` };
    }
    if ([11, 12, 20, 38, 40, 41, 50, 56, 60, 70].includes(p2)) {
      return { valid: true, etaText: '2 – 3 Working Days (Metro Air)', message: `✈️ ${pin} · Express Air Hub — Estimated Delivery in 2–3 Working Days` };
    }
    return { valid: true, etaText: '3 – 5 Working Days (Pan-India)', message: `🚚 ${pin} · Tracked Courier Dispatch — Delivery in 3–5 Working Days` };
  }

  function checkShopPincode() {
    const inp = document.getElementById('shopPinInput');
    const out = document.getElementById('shopPinResult');
    if (!inp || !out) return;
    const res = evaluateIndianPincode(inp.value);
    out.style.display = 'block';
    out.classList.toggle('is-err', !res.valid);
    out.textContent = res.message;
  }

  function updateCheckoutPincodeEta() {
    const pinEl = document.getElementById('custPincode');
    const badge = document.getElementById('pinEtaBadge');
    if (!pinEl || !badge) return;
    const raw = pinEl.value.replace(/\D/g, '');
    if (raw.length < 6) {
      badge.style.display = 'none';
      customerDetails.etaText = '3 – 5 Working Days';
      return;
    }
    const res = evaluateIndianPincode(raw);
    badge.style.display = 'block';
    badge.classList.toggle('is-err', !res.valid);
    badge.textContent = res.message;
    customerDetails.etaText = res.etaText;
  }

  function toggleGiftNoteField() {
    const chk = document.getElementById('giftNoteToggle');
    const wrap = document.getElementById('giftNoteWrap');
    if (!chk || !wrap) return;
    wrap.style.display = chk.checked ? 'block' : 'none';
    if (!chk.checked) {
      const inp = document.getElementById('custGiftNote');
      if (inp) inp.value = '';
    }
  }

  function isValidUpiUtr(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (digits.length !== 12) return { ok: false, digits, reason: `Enter 12-digit numeric UTR from PhonePe / GPay / Paytm (${digits.length}/12)` };
    if (/^(\d)\1{11}$/.test(digits) || ['123456789012', '012345678901', '987654321098', '987654321012'].includes(digits)) {
      return { ok: false, digits, reason: 'Please enter the genuine 12-digit UTR number from your UPI receipt' };
    }
    return { ok: true, digits, reason: `✓ Verified 12-digit UPI UTR (${digits}) — ready to confirm!` };
  }

  function validateUtrInput() {
    const inp = document.getElementById('custUtrInput');
    const st = document.getElementById('utrLiveStatus');
    if (!inp) return { ok: false, digits: '' };
    const clean = inp.value.replace(/\D/g, '').slice(0, 12);
    if (inp.value !== clean) inp.value = clean;
    const res = isValidUpiUtr(clean);

    inp.classList.remove('is-error', 'is-valid');
    if (st) {
      st.classList.remove('is-error', 'is-valid');
      if (clean.length === 0) {
        st.textContent = 'Pay via QR / App above, then enter 12-digit UTR to unlock order (0/12)';
      } else if (res.ok) {
        inp.classList.add('is-valid');
        st.classList.add('is-valid');
        st.textContent = res.reason;
      } else {
        st.textContent = res.reason;
        if (clean.length === 12) {
          inp.classList.add('is-error');
          st.classList.add('is-error');
        }
      }
    }
    refreshPaymentAmountsUI();
    return res;
  }

  function getPayableAmounts(mode = customerDetails.paymentMode, overrideOrder = null) {
    if (overrideOrder) {
      return {
        subtotal: overrideOrder.grossTotal || overrideOrder.subtotal || 0,
        discount: overrideOrder.discount || 0,
        finalTotal: overrideOrder.subtotal || 0
      };
    }
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discount = (prepaidCouponApplied && mode === 'UPI') ? Math.round(subtotal * 0.05) : 0;
    const finalTotal = Math.max(0, subtotal - discount);
    return { subtotal, discount, finalTotal };
  }

  function buildUpiQuery(payable, txnRef) {
    // Clean NPCI parameters (avoid unsigned mc/tr values blocked by PhonePe/GPay)
    return `pa=${encodeURIComponent(UPI_MERCHANT_ID)}&pn=${encodeURIComponent('DRY FRUIT FARM')}&am=${payable}&cu=INR&tn=${encodeURIComponent('DFF ' + txnRef)}`;
  }

  function getAppSchemeUrl(appKey, query) {
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const fallback = encodeURIComponent(window.location.href);

    if (isAndroid) {
      if (appKey === 'phonepe') return `intent://pay?${query}#Intent;scheme=upi;package=com.phonepe.app;S.browser_fallback_url=${fallback};end`;
      if (appKey === 'gpay') return `intent://pay?${query}#Intent;scheme=tez;package=com.google.android.apps.nbu.paisa.user;S.browser_fallback_url=${fallback};end`;
      if (appKey === 'paytm') return `intent://pay?${query}#Intent;scheme=paytmmp;package=net.one97.paytm;S.browser_fallback_url=${fallback};end`;
      return `upi://pay?${query}`;
    }
    if (isIOS) {
      if (appKey === 'phonepe') return `phonepe://pay?${query}`;
      if (appKey === 'gpay') return `tez://upi/pay?${query}`;
      if (appKey === 'paytm') return `paytmmp://pay?${query}`;
      return `upi://pay?${query}`;
    }
    return `upi://pay?${query}`;
  }

  function syncUpiAppHrefLinks(query) {
    const map = {
      upiBtnGpay: getAppSchemeUrl('gpay', query),
      upiBtnPaytm: getAppSchemeUrl('paytm', query),
      upiBtnPhonepe: getAppSchemeUrl('phonepe', query),
      upiBtnAny: getAppSchemeUrl('any', query)
    };
    Object.keys(map).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = map[id];
    });
  }

  function renderSummaryItems(itemsList) {
    const listEl = document.getElementById('chkSummaryItemsList');
    if (!listEl) return;
    listEl.innerHTML = (itemsList || []).map(item => `
      <div class="chk-item-row">
        <img class="chk-item-thumb" src="${escHtml(item.img || 'assets/dff_logo.webp')}" alt="${escHtml(item.name)}" width="38" height="38" onerror="this.onerror=null;this.src='assets/dff_logo.webp';">
        <div class="chk-item-meta">
          <div class="chk-item-name">${escHtml(item.name)}</div>
          <div class="chk-item-pack">${escHtml(item.weight)} × ${item.qty}</div>
        </div>
        <div class="chk-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
      </div>
    `).join('');
  }

  function refreshPaymentAmountsUI(overrideOrder = null) {
    const itemsSrc = overrideOrder ? overrideOrder.items : cart;
    const mode = overrideOrder ? (overrideOrder.customer?.paymentMode || 'UPI') : customerDetails.paymentMode;
    const { subtotal, discount, finalTotal } = getPayableAmounts(mode, overrideOrder);
    const totalQty = (itemsSrc || []).reduce((sum, item) => sum + item.qty, 0);

    renderSummaryItems(itemsSrc);

    const checkoutHeaderTotal = document.getElementById('checkoutHeaderTotal');
    const chkSummaryTotal = document.getElementById('chkSummaryTotal');
    const chkSummaryFinal = document.getElementById('chkSummaryFinal');
    const chkDiscountRow = document.getElementById('chkDiscountRow');
    const chkSummaryDiscount = document.getElementById('chkSummaryDiscount');
    const qrAmountDisplay = document.getElementById('qrAmountDisplay');
    const dynamicUpiQr = document.getElementById('dynamicUpiQr');
    const payStripItems = document.getElementById('payStripItems');
    const payStripShip = document.getElementById('payStripShip');
    const payStripTotal = document.getElementById('payStripTotal');
    const payDiscountNote = document.getElementById('payDiscountNote');
    const couponBtn = document.getElementById('prepaidCouponBtn');
    const btnText = document.getElementById('confirmPayBtnText');

    const finalFmt = `₹${finalTotal.toLocaleString('en-IN')}`;
    if (checkoutHeaderTotal) checkoutHeaderTotal.textContent = finalFmt;
    if (chkSummaryTotal) chkSummaryTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (chkSummaryFinal) chkSummaryFinal.textContent = finalFmt;
    if (qrAmountDisplay) qrAmountDisplay.textContent = finalFmt;
    if (payStripItems) payStripItems.textContent = `${totalQty} Pack${totalQty === 1 ? '' : 's'} in Bag`;
    if (payStripTotal) payStripTotal.textContent = finalFmt;

    if (payStripShip) {
      payStripShip.textContent = subtotal >= 999
        ? 'FREE'
        : `Free above ₹999 (₹${999 - subtotal} left)`;
    }
    if (chkDiscountRow && chkSummaryDiscount) {
      chkDiscountRow.style.display = discount > 0 ? 'flex' : 'none';
      chkSummaryDiscount.textContent = `-₹${discount.toLocaleString('en-IN')}`;
    }
    if (payDiscountNote) {
      payDiscountNote.textContent = discount > 0
        ? `Saved ₹${discount} with 5% UPI Off`
        : 'Extra 5% Instant Off on UPI';
    }
    if (couponBtn) {
      const activeCoupon = discount > 0 || (prepaidCouponApplied && mode === 'UPI');
      couponBtn.classList.toggle('is-applied', activeCoupon);
      couponBtn.textContent = activeCoupon ? `Applied ✓ (-₹${discount})` : 'Apply';
    }
    if (btnText && !overrideOrder) {
      const utrOk = isValidUpiUtr(document.getElementById('custUtrInput')?.value || '').ok;
      if (mode === 'UPI') {
        btnText.textContent = utrOk
          ? `Verify UTR & Confirm Order · ${finalFmt} →`
          : `Enter 12-Digit UTR After Paying · ${finalFmt}`;
      } else if (mode === 'RAZORPAY') {
        btnText.textContent = `Pay Securely via Razorpay · ${finalFmt} →`;
      } else if (mode === 'COD') {
        btnText.textContent = `Confirm COD Order · ${finalFmt} →`;
      } else {
        btnText.textContent = `Request GST Proforma · ${finalFmt} →`;
      }
    }

    if (!overrideOrder) {
      activeTxnRef = activeTxnRef || `DFF${Date.now().toString().slice(-8)}`;
      activeUpiParams = buildUpiQuery(finalTotal, activeTxnRef);
      const upiUri = `upi://pay?${activeUpiParams}`;

      if (dynamicUpiQr) {
        if (!dynamicUpiQr.getAttribute('src') || dynamicUpiQr.getAttribute('src').startsWith('https://api.qrserver.com')) {
          dynamicUpiQr.src = 'assets/user_upi_qr.png';
        }
        dynamicUpiQr.dataset.fallback = 'https://cdn.jsdelivr.net/gh/raghavkhandal72-coder/dry-fruit-farm@2fa6c0d5e2eba10bdfa0070f93339c2394b04960/assets/user_upi_qr.png';
        const dynLoader = new Image();
        dynLoader.onload = () => {
          if (dynLoader.naturalWidth > 0) dynamicUpiQr.src = dynLoader.src;
        };
        dynLoader.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
      }
      syncUpiAppHrefLinks(activeUpiParams);
    }
  }

  function openCheckoutModal() {
    if (cart.length === 0) {
      showToast('Your bag is empty! Add dry fruits to proceed.');
      return;
    }

    closeCart();
    activeTxnRef = `DFF${Date.now().toString().slice(-8)}`;
    prepaidCouponApplied = false;
    customerRating = 0;
    customerDetails.paymentMode = 'UPI';
    const upiRadio = document.querySelector('#optUpi input[name="payMethod"]');
    if (upiRadio) {
      upiRadio.checked = true;
      document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('selected'));
      document.getElementById('optUpi')?.classList.add('selected');
    }

    const summaryCol = document.getElementById('checkoutSummaryCol');
    if (summaryCol) summaryCol.classList.remove('is-expanded');
    const toggleIcon = document.getElementById('summaryToggleIcon');
    if (toggleIcon) toggleIcon.textContent = '▾';

    // Pre-fill saved customer shipping details if available
    let hasSaved = false;
    try {
      const savedCust = JSON.parse(localStorage.getItem(SAVED_CUST_KEY) || 'null');
      if (savedCust && (savedCust.name || savedCust.phone)) {
        if (savedCust.name) document.getElementById('custName').value = savedCust.name;
        if (savedCust.phone) document.getElementById('custPhone').value = savedCust.phone;
        if (savedCust.address) document.getElementById('custAddress').value = savedCust.address;
        if (savedCust.city) document.getElementById('custCity').value = savedCust.city;
        if (savedCust.pincode) document.getElementById('custPincode').value = savedCust.pincode;
        if (savedCust.email && document.getElementById('custEmail')) document.getElementById('custEmail').value = savedCust.email;
        hasSaved = true;
      }
    } catch (e) {}

    updateCheckoutPincodeEta();

    const optRzp = document.getElementById('optRazorpay');
    const cfg = getIntegrationsConfig();
    if (optRzp) {
      optRzp.style.display = (cfg.razorpayKeyId && cfg.razorpayKeyId.startsWith('rzp_')) ? 'block' : 'none';
    }

    const savedBanner = document.getElementById('savedCustBanner');
    if (savedBanner) savedBanner.style.display = hasSaved ? 'inline-flex' : 'none';

    refreshPaymentAmountsUI();

    const statusEl = document.getElementById('upiLaunchStatus');
    if (statusEl) statusEl.style.display = 'none';
    const utrInp = document.getElementById('custUtrInput');
    const utrSt = document.getElementById('utrLiveStatus');
    if (utrInp) {
      utrInp.value = '';
      utrInp.classList.remove('is-error', 'is-valid');
    }
    if (utrSt) {
      utrSt.classList.remove('is-error', 'is-valid');
      utrSt.textContent = 'Pay via QR / App above, then enter 12-digit UTR to unlock order (0/12)';
    }
    const giftChk = document.getElementById('giftNoteToggle');
    const giftWrap = document.getElementById('giftNoteWrap');
    const giftInp = document.getElementById('custGiftNote');
    if (giftChk) giftChk.checked = false;
    if (giftWrap) giftWrap.style.display = 'none';
    if (giftInp) giftInp.value = '';
    customerDetails.giftNote = '';

    showStep(1);
    if (checkoutModal) checkoutModal.classList.add('open');
  }

  function clearSavedAddress() {
    try { localStorage.removeItem(SAVED_CUST_KEY); } catch (e) {}
    ['custName', 'custPhone', 'custAddress', 'custCity', 'custPincode', 'custEmail'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    updateCheckoutPincodeEta();
    const savedBanner = document.getElementById('savedCustBanner');
    if (savedBanner) savedBanner.style.display = 'none';
    showToast('Saved address cleared');
  }

  function toggleSummaryMobile() {
    const col = document.getElementById('checkoutSummaryCol');
    const icon = document.getElementById('summaryToggleIcon');
    if (!col) return;
    const expanded = col.classList.toggle('is-expanded');
    if (icon) icon.textContent = expanded ? '▴' : '▾';
  }

  function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.classList.remove('open');
  }

  function showStep(stepNum) {
    const s1 = document.getElementById('checkoutStep1');
    const s2 = document.getElementById('checkoutStep2');
    const s3 = document.getElementById('checkoutStep3');

    const p1 = document.getElementById('pillStep1');
    const p2 = document.getElementById('pillStep2');
    const p3 = document.getElementById('pillStep3');
    const l1 = document.getElementById('stepLine1');
    const l2 = document.getElementById('stepLine2');

    if (s1) s1.style.display = stepNum === 1 ? 'block' : 'none';
    if (s2) s2.style.display = stepNum === 2 ? 'block' : 'none';
    if (s3) s3.style.display = stepNum === 3 ? 'block' : 'none';

    if (p1) p1.className = `checkout-step-pill ${stepNum > 1 ? 'is-done' : 'active'}`;
    if (p2) p2.className = `checkout-step-pill ${stepNum > 2 ? 'is-done' : (stepNum === 2 ? 'active' : '')}`;
    if (p3) p3.className = `checkout-step-pill ${stepNum === 3 ? 'active' : ''}`;
    if (l1) l1.className = `checkout-step-line ${stepNum > 1 ? 'is-done' : ''}`;
    if (l2) l2.className = `checkout-step-line ${stepNum > 2 ? 'is-done' : ''}`;

    const mainCol = document.getElementById('checkoutMainCol');
    if (mainCol) mainCol.scrollTop = 0;
  }

  function applyPaymentModeUI(mode, shouldScroll = false) {
    customerDetails.paymentMode = mode;
    const upiBox = document.getElementById('upiDetailsBox');
    const rzpBox = document.getElementById('razorpayDetailsBox');
    const codBox = document.getElementById('codDetailsBox');
    const corpBox = document.getElementById('corpDetailsBox');

    if (upiBox) upiBox.style.display = mode === 'UPI' ? 'block' : 'none';
    if (rzpBox) rzpBox.style.display = mode === 'RAZORPAY' ? 'block' : 'none';
    if (codBox) codBox.style.display = mode === 'COD' ? 'block' : 'none';
    if (corpBox) corpBox.style.display = mode === 'CORPORATE' ? 'block' : 'none';

    refreshPaymentAmountsUI();

    if (shouldScroll && mode === 'UPI' && upiBox) {
      upiBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function togglePrepaidCoupon() {
    if (currentOrder && document.getElementById('checkoutStep3')?.style.display === 'block') {
      showToast('Coupon cannot be changed after order placement');
      return;
    }
    if (customerDetails.paymentMode !== 'UPI') {
      const upiRadio = document.querySelector('#optUpi input');
      if (upiRadio) {
        upiRadio.checked = true;
        document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('selected'));
        document.getElementById('optUpi')?.classList.add('selected');
      }
      customerDetails.paymentMode = 'UPI';
      prepaidCouponApplied = true;
      applyPaymentModeUI('UPI', false);
    } else {
      prepaidCouponApplied = !prepaidCouponApplied;
      refreshPaymentAmountsUI();
    }
    const { discount } = getPayableAmounts('UPI');
    showToast(prepaidCouponApplied
      ? `🎉 PREPAID5 applied — ₹${discount} instant UPI discount unlocked!`
      : 'Coupon removed');
  }

  function goToPayment() {
    const name = document.getElementById('custName')?.value.trim();
    const phone = document.getElementById('custPhone')?.value.trim();
    const email = document.getElementById('custEmail')?.value.trim() || '';
    const address = document.getElementById('custAddress')?.value.trim();
    const city = document.getElementById('custCity')?.value.trim();
    const pincode = document.getElementById('custPincode')?.value.trim();
    const giftEnabled = document.getElementById('giftNoteToggle')?.checked;
    const giftNote = giftEnabled ? (document.getElementById('custGiftNote')?.value.trim() || '') : '';

    if (!name || !phone || !address || !city || !pincode) {
      showToast('Please fill in all delivery details.');
      return;
    }

    const pinRes = evaluateIndianPincode(pincode);
    customerDetails.name = name;
    customerDetails.phone = phone;
    customerDetails.email = email;
    customerDetails.address = address;
    customerDetails.city = city;
    customerDetails.pincode = pincode;
    customerDetails.etaText = pinRes.etaText;
    customerDetails.giftNote = giftNote;

    try {
      localStorage.setItem(SAVED_CUST_KEY, JSON.stringify({ name, phone, email, address, city, pincode }));
    } catch (e) {}

    showStep(2);
    applyPaymentModeUI(customerDetails.paymentMode || 'UPI', false);
  }

  function backToStep1() {
    showStep(1);
  }

  function copyUpiId() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(UPI_MERCHANT_ID).catch(() => {});
    }
    const copyBtn = document.getElementById('copyUpiBtn');
    if (copyBtn) {
      copyBtn.textContent = 'Copied ✓';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
    }
    showToast(`📋 Copied UPI ID: ${UPI_MERCHANT_ID}`);
  }

  function downloadUpiQr() {
    const { finalTotal } = getPayableAmounts();
    const canvas = document.createElement('canvas');
    canvas.width = 360;
    canvas.height = 440;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0E1B2E';
    ctx.fillRect(0, 0, 360, 440);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(18, 80, 324, 286);

    ctx.fillStyle = '#F3C668';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DRY FRUIT FARM', 180, 38);
    ctx.fillStyle = '#FAF7F2';
    ctx.font = '12px monospace';
    ctx.fillText('SCAN OR UPLOAD IN PHONEPE / GPAY / PAYTM', 180, 60);

    const finishDownload = (qrSourceImg) => {
      if (qrSourceImg) {
        ctx.drawImage(qrSourceImg, 65, 95, 230, 230);
      }
      ctx.fillStyle = '#0E1B2E';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(`Pay ₹${finalTotal.toLocaleString('en-IN')}`, 180, 348);

      ctx.fillStyle = '#F3C668';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(UPI_MERCHANT_ID, 180, 396);
      ctx.fillStyle = 'rgba(250,247,242,0.75)';
      ctx.font = '11px sans-serif';
      ctx.fillText('In PhonePe/GPay: Scan any QR → Upload from Gallery', 180, 420);

      try {
        const a = document.createElement('a');
        a.download = `DFF_UPI_QR_${finalTotal}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (e) {}
    };

    const localQr = new Image();
    localQr.onload = () => finishDownload(localQr);
    localQr.onerror = () => finishDownload(null);
    localQr.src = 'assets/user_upi_qr.png';

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(UPI_MERCHANT_ID).catch(() => {});
    }
    showToast('⬇ QR Saved! Open PhonePe/GPay → Scan QR → Upload from Gallery');
  }

  function launchUpiApp(appKey, ev) {
    const labels = {
      gpay: 'Google Pay',
      paytm: 'Paytm',
      phonepe: 'PhonePe',
      any: 'BHIM / Any UPI'
    };
    const appName = labels[appKey] || 'UPI App';
    customerDetails.selectedUpiApp = appName;

    const statusEl = document.getElementById('upiLaunchStatus');
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(UPI_MERCHANT_ID).catch(() => {});
    }

    if (isMobile) {
      const el = ev && ev.currentTarget ? ev.currentTarget : null;
      if (el) el.href = getAppSchemeUrl(appKey, activeUpiParams);
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = `Opening ${appName}... If your device blocks direct intent, tap "Save QR PNG" & upload from Gallery inside ${appName}.`;
      }
      showToast(`Launching ${appName}...`);
      return true;
    } else {
      if (ev) ev.preventDefault();
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = `Desktop mode: Scan the QR code on the left with ${appName} on your phone (UPI ID copied).`;
      }
      showToast(`Scan QR with ${appName} on your phone (UPI ID copied)`);
      return false;
    }
  }

  document.querySelectorAll('input[name="payMethod"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('selected'));
      e.target.closest('.payment-option-card')?.classList.add('selected');
      applyPaymentModeUI(e.target.value, true);
    });
  });

  function rateCheckout(stars) {
    customerRating = stars;
    document.querySelectorAll('#rateStarsWrap .rate-star-btn').forEach(btn => {
      const val = parseInt(btn.getAttribute('data-star'), 10);
      btn.classList.toggle('is-active', val <= stars);
    });
    const promptEl = document.getElementById('ratePromptText');
    if (promptEl) {
      promptEl.textContent = stars >= 4
        ? `Thank you for your ${stars}★ feedback!`
        : `Thank you for rating ${stars}★ — we’ll keep improving!`;
    }
    showToast(`⭐ Thank you for your ${stars}/5 feedback!`);
  }

  function loadRazorpaySdkAndPay(rzpKey, finalTotal, onPaid, onCancel) {
    const startCheckout = () => {
      try {
        const rzp = new window.Razorpay({
          key: rzpKey,
          amount: finalTotal * 100,
          currency: 'INR',
          name: 'Dry Fruit Farm',
          description: `${cart.length} item(s) · Eat Natural • Live Healthy`,
          prefill: {
            name: customerDetails.name,
            email: customerDetails.email || 'orders@dryfruitfarm.com',
            contact: customerDetails.phone
          },
          notes: {
            city: customerDetails.city,
            pincode: customerDetails.pincode,
            giftNote: customerDetails.giftNote || 'None'
          },
          theme: { color: '#0E1B2E' },
          handler: function (resp) {
            onPaid(resp.razorpay_payment_id || '');
          },
          modal: {
            ondismiss: function () {
              if (onCancel) onCancel();
            }
          }
        });
        rzp.open();
      } catch (e) {
        if (onCancel) onCancel();
      }
    };

    if (typeof window.Razorpay === 'function') {
      startCheckout();
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = startCheckout;
    s.onerror = () => { if (onCancel) onCancel(); };
    document.head.appendChild(s);
  }

  function finalizeConfirmedOrder(razorpayPayId = '') {
    const { subtotal: grossTotal, discount, finalTotal } = getPayableAmounts();
    const couponCode = discount > 0 ? 'PREPAID5' : '';
    customerDetails.discount = discount;
    customerDetails.couponCode = couponCode;
    if (razorpayPayId) {
      customerDetails.utr = razorpayPayId;
      customerDetails.selectedUpiApp = 'Razorpay';
    }

    const orderId = `DFF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    currentOrder = {
      orderId,
      date: new Date(),
      customer: { ...customerDetails },
      items: [...cart],
      grossTotal,
      discount,
      couponCode,
      subtotal: finalTotal,
      etaText: customerDetails.etaText || '3 – 5 Working Days'
    };

    try {
      const hist = JSON.parse(localStorage.getItem(SAVED_ORDERS_KEY) || '[]');
      hist.unshift({
        orderId,
        date: currentOrder.date.toISOString(),
        total: finalTotal,
        grossTotal,
        discount,
        couponCode,
        paymentMode: customerDetails.paymentMode,
        etaText: currentOrder.etaText,
        itemsCount: currentOrder.items.length,
        items: currentOrder.items,
        customer: currentOrder.customer
      });
      localStorage.setItem(SAVED_ORDERS_KEY, JSON.stringify(hist.slice(0, 12)));
    } catch (e) {}

    const confirmedCustName = document.getElementById('confirmedCustName');
    const confirmedCustPhone = document.getElementById('confirmedCustPhone');
    const confirmedAddressLine = document.getElementById('confirmedAddressLine');
    const confirmedOrderId = document.getElementById('confirmedOrderId');
    const confirmedPaymentStatus = document.getElementById('confirmedPaymentStatus');
    const confirmedTotal = document.getElementById('confirmedTotal');
    const confirmedGiftRow = document.getElementById('confirmedGiftRow');
    const confirmedGiftNote = document.getElementById('confirmedGiftNote');
    const confirmedEtaText = document.getElementById('confirmedEtaText');
    const notifyStatusNote = document.getElementById('notifyStatusNote');

    if (confirmedCustName) confirmedCustName.textContent = customerDetails.name;
    if (confirmedCustPhone) confirmedCustPhone.textContent = `+91 ${customerDetails.phone}`;
    if (confirmedAddressLine) {
      confirmedAddressLine.textContent = `${customerDetails.address}, ${customerDetails.city} - ${customerDetails.pincode}`;
    }
    if (confirmedOrderId) confirmedOrderId.textContent = orderId;
    if (confirmedPaymentStatus) {
      if (customerDetails.paymentMode === 'RAZORPAY') {
        confirmedPaymentStatus.textContent = `PAID (Razorpay · ${razorpayPayId || 'Verified'})`;
      } else if (customerDetails.paymentMode === 'UPI') {
        confirmedPaymentStatus.textContent = `UPI REF SUBMITTED · VERIFYING (${customerDetails.utr})`;
      } else if (customerDetails.paymentMode === 'CORPORATE') {
        confirmedPaymentStatus.textContent = 'CORPORATE GST PROFORMA REQUESTED';
      } else {
        confirmedPaymentStatus.textContent = 'CASH / UPI ON DELIVERY';
      }
    }
    if (confirmedTotal) {
      confirmedTotal.textContent = discount > 0
        ? `₹${finalTotal.toLocaleString('en-IN')} (Saved ₹${discount})`
        : `₹${finalTotal.toLocaleString('en-IN')}`;
    }
    if (confirmedGiftRow && confirmedGiftNote) {
      if (customerDetails.giftNote) {
        confirmedGiftRow.style.display = 'flex';
        confirmedGiftNote.textContent = `"${customerDetails.giftNote}"`;
      } else {
        confirmedGiftRow.style.display = 'none';
      }
    }
    if (confirmedEtaText) confirmedEtaText.textContent = currentOrder.etaText;
    if (notifyStatusNote) {
      notifyStatusNote.textContent = currentLang === 'hi'
        ? `ऑर्डर (${orderId}) सेव हो गया है। डिस्पैच सहायता: +91 94608 12233`
        : `Order ${orderId} saved cleanly on this device. Express Dispatch Desk: +91 94608 12233.`;
    }

    document.querySelectorAll('#rateStarsWrap .rate-star-btn').forEach(b => b.classList.remove('is-active'));
    const rp = document.getElementById('ratePromptText');
    if (rp) rp.textContent = 'Rate your checkout experience:';

    const cfg = getIntegrationsConfig();
    if (cfg.googleSheetWebhook) {
      try {
        fetch(cfg.googleSheetWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'ORDER', order: currentOrder })
        }).catch(() => {});
      } catch (e) {}
    }

    const notifyHook = cfg.notifyWorkerUrl || window.DFF_NOTIFY_WEBHOOK || window.DFF_WA_WEBHOOK;
    if (notifyHook) {
      try {
        fetch(notifyHook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order: currentOrder })
        }).then(res => {
          if (res && res.ok && notifyStatusNote) {
            notifyStatusNote.textContent = `✓ Confirmation SMS/WhatsApp triggered for +91 ${customerDetails.phone}.`;
          }
        }).catch(() => {});
      } catch (e) {}
    }

    cart = [];
    saveCart();
    refreshPaymentAmountsUI(currentOrder);

    showStep(3);
    showToast(`Order ${orderId} Confirmed! Thank you, ${customerDetails.name}!`);
  }

  function completePayment() {
    const btn = document.getElementById('confirmPayBtn');
    const btnText = document.getElementById('confirmPayBtnText');
    const prevLabel = btnText ? btnText.textContent : '';

    const rawUtr = document.getElementById('custUtrInput')?.value.trim() || '';
    customerDetails.companyName = document.getElementById('custCompanyName')?.value.trim() || '';
    customerDetails.companyGst = document.getElementById('custCompanyGst')?.value.trim() || '';

    const cfg = getIntegrationsConfig();
    if (customerDetails.paymentMode === 'RAZORPAY' && cfg.razorpayKeyId) {
      const { finalTotal } = getPayableAmounts('RAZORPAY');
      if (btn) btn.disabled = true;
      if (btnText) btnText.textContent = 'Opening Razorpay...';
      loadRazorpaySdkAndPay(
        cfg.razorpayKeyId,
        finalTotal,
        (payId) => {
          if (btn) btn.disabled = false;
          if (btnText) btnText.textContent = prevLabel || 'Verify & Place Order';
          finalizeConfirmedOrder(payId);
        },
        () => {
          if (btn) btn.disabled = false;
          if (btnText) btnText.textContent = prevLabel || 'Verify & Place Order';
          showToast('Razorpay window closed — no charge made.');
        }
      );
      return;
    }

    if (customerDetails.paymentMode === 'UPI') {
      const utrCheck = isValidUpiUtr(rawUtr);
      if (!utrCheck.ok) {
        const inp = document.getElementById('custUtrInput');
        const st = document.getElementById('utrLiveStatus');
        const launchEl = document.getElementById('upiLaunchStatus');
        if (inp) {
          inp.classList.remove('is-valid', 'is-error');
          void inp.offsetWidth;
          inp.classList.add('is-error');
          inp.focus();
        }
        if (st) {
          st.classList.remove('is-valid');
          st.classList.add('is-error');
          st.textContent = utrCheck.reason;
        }
        if (launchEl) {
          launchEl.style.display = 'block';
          launchEl.textContent = 'UPI payment verify nahi hui! Pehle QR scan ya PhonePe/GPay/Paytm se pay karein aur 12-digit UTR daalein (ya COD chunein).';
        }
        showToast('Pay via UPI first & enter valid 12-digit UTR to continue!');
        return;
      }
      customerDetails.utr = utrCheck.digits;
    } else {
      customerDetails.utr = rawUtr;
    }

    if (btn) btn.disabled = true;
    if (btnText) btnText.textContent = 'Processing & Confirming...';
    setTimeout(() => {
      if (btn) btn.disabled = false;
      if (btnText) btnText.textContent = prevLabel || 'Verify & Place Order';
      finalizeConfirmedOrder();
    }, 650);
  }

  /* --------------------------------------------------------------------------
     10B. PRODUCT QUICK-VIEW, ORDERS TRACKER & CORPORATE B2B QUOTE MODALS
     -------------------------------------------------------------------------- */
  let qvProductId = null;
  let qvSelectedWeight = null;

  function inferProductOrigin(prod) {
    const n = (prod.name || '').toLowerCase();
    if (n.includes('california') || n.includes('cranberry') || n.includes('blueberry')) return '🌱 California / Americas Harvest';
    if (n.includes('iran') || n.includes('akhabri') || n.includes('mamra') || n.includes('afghan') || n.includes('anj')) return '🌿 Premium Iran / Afghan Orchards';
    if (n.includes('chilean') || n.includes('walnut')) return '🏔️ Chilean / Kashmiri Valleys';
    if (n.includes('date') || n.includes('khajoor')) return '🌴 Arabian Imported Crop';
    if (prod.category === 'hampers' || prod.category === 'combos') return '🎁 Handcrafted in Jodhpur, India';
    return '🌾 Select Indian & Global Farms';
  }

  function getNutritionStats(prod) {
    if (prod.category === 'seeds') return [['560 kcal', 'Energy'], ['24g', 'Protein'], ['44g', 'Good Fats'], ['12g', 'Fiber']];
    if (prod.category === 'dryfruits' || prod.category === 'berries') return [['290 kcal', 'Energy'], ['3g', 'Protein'], ['0.5g', 'Fat'], ['8g', 'Fiber']];
    if (prod.category === 'hampers' || prod.category === 'combos') return [['Mixed', 'Assorted'], ['18g', 'Protein'], ['Zero', 'Cholesterol'], ['100%', 'Natural']];
    return [['585 kcal', 'Energy'], ['20g', 'Protein'], ['49g', 'Good Fats'], ['10g', 'Fiber']];
  }

  function renderQvVariantState(prod) {
    const keys = Object.keys(prod.variants);
    const w = prod.variants[qvSelectedWeight] ? qvSelectedWeight : keys[0];
    qvSelectedWeight = w;
    const v = prod.variants[w];

    const weightsWrap = document.getElementById('qvWeights');
    if (weightsWrap) {
      weightsWrap.innerHTML = keys.map(k => `
        <button type="button" class="qv-weight-btn ${k === w ? 'active' : ''}" onclick="window.DFF.selectQvWeight('${escAttr(k)}')">${escHtml(k)}</button>
      `).join('');
    }
    const qvPrice = document.getElementById('qvPrice');
    const qvMrp = document.getElementById('qvMrp');
    const qvOff = document.getElementById('qvOff');
    const qvAddBtn = document.getElementById('qvAddBtn');

    if (qvPrice) qvPrice.textContent = `₹${v.price.toLocaleString('en-IN')}`;
    if (qvMrp) qvMrp.textContent = `₹${v.mrp.toLocaleString('en-IN')}`;
    if (qvOff) qvOff.textContent = v.discount || 'VALUE PACK';
    if (qvAddBtn) {
      qvAddBtn.textContent = `+ Add ${w} to Bag · ₹${v.price.toLocaleString('en-IN')}`;
      qvAddBtn.onclick = () => {
        selectedWeights[prod.id] = w;
        addToCart(prod.id, w);
        closeQuickView();
      };
    }
  }

  function openQuickView(productId) {
    const resolvedId = idAliases[productId] || productId;
    const prod = products.find(p => p.id === resolvedId) || legacyQuickAddItems[resolvedId];
    if (!prod) return;
    closeMenu();
    qvProductId = prod.id;
    qvSelectedWeight = selectedWeights[prod.id] || Object.keys(prod.variants)[0];

    const qvImg = document.getElementById('qvImg');
    const qvTitle = document.getElementById('qvTitle');
    const qvDesc = document.getElementById('qvDesc');
    const qvCat = document.getElementById('qvCategoryBadge');
    const qvRate = document.getElementById('qvRatingRow');
    const qvOrigin = document.getElementById('qvOriginBadge');
    const qvNutri = document.getElementById('qvNutritionGrid');
    const qvPinOut = document.getElementById('qvPinResult');

    if (qvImg) {
      qvImg.alt = prod.name;
      qvImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
      qvImg.onerror = function () { this.onerror = null; this.src = 'assets/dff_logo.webp'; };
      qvImg.src = prod.img;
    }
    if (qvTitle) qvTitle.textContent = prod.name;
    if (qvDesc) qvDesc.textContent = prod.description;
    if (qvCat) qvCat.textContent = (prod.category || 'DRY FRUITS').toUpperCase();
    if (qvRate) qvRate.textContent = `★★★★★ (${prod.reviewCount || '1,200+'})`;
    if (qvOrigin) qvOrigin.textContent = inferProductOrigin(prod);
    if (qvPinOut) qvPinOut.style.display = 'none';

    if (qvNutri) {
      qvNutri.innerHTML = getNutritionStats(prod).map(([val, lbl]) => `
        <div class="qv-nutri-cell"><b>${escHtml(val)}</b><span>${escHtml(lbl)}</span></div>
      `).join('');
    }
    renderQvVariantState(prod);
    document.getElementById('quickViewModal')?.classList.add('open');
  }

  function closeQuickView() {
    document.getElementById('quickViewModal')?.classList.remove('open');
  }

  function selectQvWeight(weight) {
    const prod = products.find(p => p.id === qvProductId) || legacyQuickAddItems[qvProductId];
    if (!prod || !prod.variants[weight]) return;
    qvSelectedWeight = weight;
    renderQvVariantState(prod);
  }

  function checkQvPincode() {
    const inp = document.getElementById('qvPinInput');
    const out = document.getElementById('qvPinResult');
    if (!inp || !out) return;
    const res = evaluateIndianPincode(inp.value);
    out.style.display = 'block';
    out.style.color = res.valid ? '#065F46' : '#991B1B';
    out.style.background = res.valid ? '#ECFDF5' : '#FEF2F2';
    out.style.borderColor = res.valid ? '#A7F3D0' : '#FECACA';
    out.textContent = res.message;
  }

  function openOrdersModal() {
    closeMenu();
    closeCart();
    renderOrdersList();
    document.getElementById('ordersModal')?.classList.add('open');
  }

  function closeOrdersModal() {
    document.getElementById('ordersModal')?.classList.remove('open');
  }

  function renderOrdersList() {
    const wrap = document.getElementById('ordersListWrap');
    if (!wrap) return;
    const query = (document.getElementById('ordersLookupInput')?.value || '').trim().toLowerCase();
    let hist = [];
    try {
      hist = JSON.parse(localStorage.getItem(SAVED_ORDERS_KEY) || '[]');
    } catch (e) {}

    if (query) {
      hist = hist.filter(o =>
        (o.orderId || '').toLowerCase().includes(query) ||
        (o.customer?.phone || '').includes(query) ||
        (o.customer?.name || '').toLowerCase().includes(query)
      );
    }

    if (hist.length === 0) {
      wrap.innerHTML = `
        <div style="text-align:center;padding:28px 16px;background:#FAF7F2;border:1px solid #E2D9C8;border-radius:12px;">
          <div style="font-size:2rem;margin-bottom:6px;">📦</div>
          <div style="font-weight:800;color:#0E1B2E;margin-bottom:4px;">${query ? `No matching order found for "${escHtml(query)}" on this device` : 'No saved orders on this browser yet'}</div>
          <p style="font-size:0.78rem;color:#64748B;margin-bottom:12px;">
            Orders placed from this browser appear here automatically with live dispatch status &amp; PDF invoice. For orders placed on another phone, contact our Express Desk.
          </p>
          <a href="https://wa.me/919460812233?text=${encodeURIComponent('Hello Dry Fruit Farm, I want live tracking update for my order' + (query ? ': ' + query : '.'))}" target="_blank" rel="noopener" class="chk-btn-wa" style="max-width:340px;margin:0 auto;">
            <span>Track via WhatsApp Desk (+91 94608 12233)</span>
          </a>
        </div>
      `;
      return;
    }

    wrap.innerHTML = hist.map((o, idx) => {
      const dt = o.date ? new Date(o.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
      const itemSummary = (o.items && o.items.length)
        ? o.items.map(it => `${escHtml(it.name)} (${escHtml(it.weight)}) ×${it.qty}`).join(', ')
        : `${o.itemsCount || 1} Pack(s)`;
      return `
        <div class="order-hist-card">
          <div class="order-hist-head">
            <div>
              <span class="chk-order-pill">${escHtml(o.orderId)}</span>
              <span style="font-size:0.72rem;color:#64748B;margin-left:6px;">${escHtml(dt)} · ${escHtml(o.paymentMode || 'UPI')}</span>
            </div>
            <b style="font-family:var(--font-mono);color:#0E1B2E;">₹${(o.total || 0).toLocaleString('en-IN')}</b>
          </div>
          <div class="order-hist-meta">
            <div><b>Items:</b> ${itemSummary}</div>
            <div><b>Status:</b> <span style="color:#15803D;font-weight:700;">Placed ✓ → Fresh Packing (Jodhpur)</span> · ETA: ${escHtml(o.etaText || '3–5 Working Days')}</div>
            ${o.customer?.giftNote ? `<div><b>🎁 Gift Note:</b> "${escHtml(o.customer.giftNote)}"</div>` : ''}
          </div>
          <div class="order-hist-actions">
            ${(o.items && o.items.length) ? `
              <button type="button" class="chk-btn-primary" onclick="window.DFF.viewHistoryReceipt(${idx}, true)">Invoice PDF</button>
              <button type="button" class="chk-btn-outline" onclick="window.DFF.viewHistoryReceipt(${idx}, false)">78mm Slip</button>
              <button type="button" class="chk-btn-outline" onclick="window.DFF.reorderHistory(${idx})">↻ Reorder</button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function viewHistoryReceipt(idx, asPdf) {
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem(SAVED_ORDERS_KEY) || '[]'); } catch (e) {}
    const o = hist[idx];
    if (!o || !o.items || !o.items.length) return;
    currentOrder = {
      orderId: o.orderId,
      date: new Date(o.date || Date.now()),
      customer: o.customer || { paymentMode: o.paymentMode || 'UPI' },
      items: o.items,
      grossTotal: o.grossTotal || o.total,
      discount: o.discount || 0,
      couponCode: o.couponCode || '',
      subtotal: o.total,
      etaText: o.etaText || '3 – 5 Working Days'
    };
    closeOrdersModal();
    if (asPdf) downloadReceiptPDF();
    else openReceiptModal(currentOrder);
  }

  function reorderHistory(idx) {
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem(SAVED_ORDERS_KEY) || '[]'); } catch (e) {}
    const o = hist[idx];
    if (!o || !o.items || !o.items.length) return;
    o.items.forEach(it => addToCart(it.id, it.weight));
    closeOrdersModal();
    openCart();
    showToast(`Added items from ${o.orderId} back to your bag!`);
  }

  function openB2bModal() {
    closeMenu();
    resetB2bModal();
    document.getElementById('b2bModal')?.classList.add('open');
  }

  function closeB2bModal() {
    document.getElementById('b2bModal')?.classList.remove('open');
  }

  function resetB2bModal() {
    const f = document.getElementById('b2bQuoteForm');
    const c = document.getElementById('b2bConfirmedBox');
    if (f) f.style.display = 'block';
    if (c) c.style.display = 'none';
  }

  function submitB2bQuote() {
    const company = document.getElementById('b2bCompany')?.value.trim();
    const contactName = document.getElementById('b2bContact')?.value.trim();
    const phone = document.getElementById('b2bPhone')?.value.trim();
    const city = document.getElementById('b2bCity')?.value.trim();
    const qtyTier = document.getElementById('b2bQtyTier')?.value || '50 - 150 Boxes';
    const budgetTier = document.getElementById('b2bBudgetTier')?.value || '₹1,000 - ₹1,799';
    const occasion = document.getElementById('b2bOccasion')?.value || 'Corporate Gifting';
    const notes = document.getElementById('b2bNotes')?.value.trim() || '';
    const branding = !!document.getElementById('b2bBranding')?.checked;
    const gst = !!document.getElementById('b2bGst')?.checked;

    if (!company || !contactName || !phone || !city) {
      showToast('Please fill all required corporate details.');
      return;
    }

    const quoteId = `DFF-B2B-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      type: 'B2B_QUOTE',
      quoteId,
      company,
      contactName,
      phone,
      city,
      qtyTier,
      budgetTier,
      occasion,
      branding,
      gst,
      notes
    };

    const cfg = getIntegrationsConfig();
    if (cfg.googleSheetWebhook) {
      try {
        fetch(cfg.googleSheetWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).catch(() => {});
      } catch (e) {}
    }

    const msg = [
      `🏢 *CORPORATE & BULK QUOTE REQUEST (${quoteId})*`,
      `Company: ${company}`,
      `Contact: ${contactName} (+91 ${phone})`,
      `City: ${city}`,
      `Quantity Tier: ${qtyTier}`,
      `Budget / Box: ${budgetTier}`,
      `Occasion: ${occasion}`,
      `Custom Branding: ${branding ? 'Yes' : 'No'} | GST Invoice: ${gst ? 'Yes' : 'No'}`,
      notes ? `Notes: ${notes}` : '',
      `\nPlease share curated catalog PDF & B2B pricing.`
    ].filter(Boolean).join('\n');

    const waBtn = document.getElementById('b2bWaBtn');
    if (waBtn) {
      waBtn.onclick = () => window.open(`https://wa.me/919460812233?text=${encodeURIComponent(msg)}`, '_blank');
    }

    const qidEl = document.getElementById('b2bQuoteIdDisplay');
    if (qidEl) qidEl.textContent = quoteId;
    const f = document.getElementById('b2bQuoteForm');
    const c = document.getElementById('b2bConfirmedBox');
    if (f) f.style.display = 'none';
    if (c) c.style.display = 'block';
    showToast(`Corporate Quote ${quoteId} Ready!`);
  }

  function sendOrderToWhatsApp() {
    if (!currentOrder && cart.length === 0) {
      showToast('No active order found.');
      return;
    }

    const ord = currentOrder || {
      orderId: `DFF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: customerDetails,
      items: cart,
      subtotal: cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
    };

    const corpMeta = [ord.customer.companyName, ord.customer.companyGst ? `GSTIN: ${ord.customer.companyGst}` : ''].filter(Boolean).join(' | ');
    let msg = '╔════════════════════════════════════╗\n';
    msg += '   🌾 DRY FRUIT FARM (DFF) ORDER\n';
    msg += '     EAT NATURAL • LIVE HEALTHY\n';
    msg += '╚════════════════════════════════════╝\n\n';
    msg += `ORDER ID: ${ord.orderId}\n`;
    msg += `CUSTOMER: ${ord.customer.name || 'Valued Customer'} (${ord.customer.phone || 'N/A'})\n`;
    msg += `ADDRESS: ${ord.customer.address || 'N/A'}, ${ord.customer.city || ''} - ${ord.customer.pincode || ''}\n`;
    msg += `PAYMENT: ${ord.customer.paymentMode}${ord.customer.selectedUpiApp ? ' (' + ord.customer.selectedUpiApp + ')' : ''}${ord.customer.utr ? ' | UTR: ' + ord.customer.utr : ''}${corpMeta ? ' | ' + corpMeta : ''}\n`;
    if (ord.customer.giftNote) {
      msg += `🎁 GIFT CARD NOTE: "${ord.customer.giftNote}"\n`;
    }
    msg += '\n';
    msg += 'ITEMS IN ORDER:\n';
    ord.items.forEach((it, idx) => {
      msg += `${idx + 1}. ${it.name} [${it.weight}] × ${it.qty} = ₹${it.price * it.qty}\n`;
    });
    if (ord.discount > 0) {
      msg += `\nPREPAID5 (5% UPI OFF): -₹${ord.discount.toLocaleString('en-IN')}\n`;
    }
    msg += `\n────────────────────────────────────\n`;
    msg += `TOTAL AMOUNT: ₹${ord.subtotal.toLocaleString('en-IN')} INR\n\n`;
    msg += `Kindly share priority dispatch & tracking details. Thank you!`;

    const waUrl = 'https://wa.me/919460812233?text=' + encodeURIComponent(msg);
    window.open(waUrl, '_blank');
  }

  function openReceiptModal(orderObj = null) {
    const items = orderObj ? orderObj.items : cart;
    const subtotal = orderObj ? orderObj.subtotal : cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (items.length === 0) {
      showToast('Your bag is empty! Add dry fruits to generate receipt.');
      return;
    }

    const receiptDateTime = document.getElementById('receiptDateTime');
    const receiptItems = document.getElementById('receiptItems');
    const receiptSubtotal = document.getElementById('receiptSubtotal');
    const receiptTax = document.getElementById('receiptTax');
    const receiptGrandTotal = document.getElementById('receiptGrandTotal');

    const now = orderObj ? orderObj.date : new Date();
    if (receiptDateTime) {
      receiptDateTime.textContent = now.toLocaleDateString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }) + (orderObj ? ` | Ord: ${orderObj.orderId}` : '');
    }

    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal;

    if (receiptItems) {
      receiptItems.innerHTML = items.map(item => `
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <div style="max-width:180px;">
            <div style="font-weight:700;">${item.name}</div>
            <div style="font-size:8px;color:#555;">Pack: ${item.weight}</div>
          </div>
          <div style="text-align:right;">
            <div>${item.qty} × ₹${item.price}</div>
            <div style="font-weight:700;">₹${item.qty * item.price}</div>
          </div>
        </div>
      `).join('') + (orderObj?.customer?.giftNote ? `<div style="margin-top:6px;padding-top:4px;border-top:1px dashed #999;font-size:8.5px;"><b>Gift Card Note:</b> "${escHtml(orderObj.customer.giftNote)}"</div>` : '');
    }

    if (receiptSubtotal) receiptSubtotal.textContent = `₹${(subtotal - tax).toLocaleString('en-IN')}`;
    if (receiptTax) receiptTax.textContent = `₹${tax.toLocaleString('en-IN')}`;
    if (receiptGrandTotal) receiptGrandTotal.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;

    if (receiptModal) receiptModal.classList.add('open');
  }

  function viewReceiptFromOrder() {
    if (currentOrder) openReceiptModal(currentOrder);
    else openReceiptModal();
  }

  function downloadReceiptPDF() {
    if (receiptModal && !receiptModal.classList.contains('open')) {
      openReceiptModal(currentOrder);
    }
    showToast('🖨️ Opening print / PDF download dialog...');
    setTimeout(() => {
      window.print();
    }, 280);
  }

  function downloadReceiptSlip() {
    const items = currentOrder ? currentOrder.items : cart;
    const subtotal = currentOrder ? currentOrder.subtotal : cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const orderId = currentOrder ? currentOrder.orderId : `DFF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (items.length === 0) {
      showToast('No items in bag to download receipt.');
      return;
    }

    const tax = Math.round(subtotal * 0.05);
    const dateStr = new Date().toLocaleString('en-IN');

    let text = '========================================\n';
    text += '            DRY FRUIT FARM              \n';
    text += '       EAT NATURAL • LIVE HEALTHY       \n';
    text += '  Circuit House Road, Ratanada, Jodhpur \n';
    text += ' Phone: +91 94608 12233 | FSSAI: 12219027000189\n';
    text += ` Date: ${dateStr}\n`;
    text += ` Order ID: ${orderId}\n`;
    if (currentOrder && currentOrder.customer && currentOrder.customer.name) {
      text += ` Customer: ${currentOrder.customer.name} (${currentOrder.customer.phone || ''})\n`;
      text += ` Address: ${currentOrder.customer.address}, ${currentOrder.customer.city} - ${currentOrder.customer.pincode}\n`;
      if (currentOrder.customer.giftNote) {
        text += ` Gift Note: ${currentOrder.customer.giftNote}\n`;
      }
    }
    text += '----------------------------------------\n';
    text += 'ITEM (WEIGHT)          QTY    PRICE     \n';
    text += '----------------------------------------\n';
    items.forEach(it => {
      const nameLine = `${it.name} (${it.weight})`.padEnd(23, ' ').substring(0, 23);
      const qtyLine = `${it.qty}`.padEnd(6, ' ');
      const priceLine = `₹${it.price * it.qty}`;
      text += `${nameLine} ${qtyLine} ${priceLine}\n`;
    });
    text += '----------------------------------------\n';
    text += `SUBTOTAL:                    ₹${subtotal - tax}\n`;
    text += `TAX (GST 5%):                ₹${tax}\n`;
    text += `TOTAL PAYABLE:               ₹${subtotal}\n`;
    text += '========================================\n';
    text += '     *** 100% GENUINE & LAB TESTED ***   \n';
    text += '    Thank you for shopping with DFF!    \n';
    text += '========================================\n';

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DFF_Receipt_${orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('📥 78mm Receipt slip downloaded!');
  }

  if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckoutModal);
  if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);

  if (receiptBtn) receiptBtn.addEventListener('click', () => openReceiptModal());
  if (receiptModal) {
    receiptModal.addEventListener('click', (e) => {
      if (e.target === receiptModal) receiptModal.classList.remove('open');
    });
  }

  if (waOrderBtn) waOrderBtn.addEventListener('click', sendOrderToWhatsApp);
  ['quickViewModal', 'ordersModal', 'b2bModal', 'checkoutModal'].forEach(id => {
    const m = document.getElementById(id);
    if (m) {
      m.addEventListener('click', (e) => {
        if (e.target === m) m.classList.remove('open');
      });
    }
  });

  /* --------------------------------------------------------------------------
     11. GLOBAL PUBLIC INTERFACE
     -------------------------------------------------------------------------- */
  window.DFF = {
    addToCart,
    updateQty: updateItemQty,
    selectWeight: function (productId, weight) {
      selectedWeights[productId] = weight;
      const activeFilter = document.querySelector('.shop-filter-btn.active')?.getAttribute('data-filter') || 'all';
      renderProducts(activeFilter, currentSearchQuery);
    },
    addFromCatalog: function (productId) {
      const prod = products.find(p => p.id === productId);
      const fallback = prod ? Object.keys(prod.variants)[0] : '200g';
      const weight = (prod && prod.variants[selectedWeights[productId]]) ? selectedWeights[productId] : fallback;
      addToCart(productId, weight);
    },
    addCustomGiftBox: function () {
      addToCart('mdf-6-jar-gift-box', '1.2kg');
    },
    openCheckoutModal,
    closeCheckoutModal,
    clearSavedAddress,
    toggleSummaryMobile,
    toggleGiftNoteField,
    updateCheckoutPincodeEta,
    checkShopPincode,
    openQuickView,
    closeQuickView,
    selectQvWeight,
    checkQvPincode,
    openOrdersModal,
    closeOrdersModal,
    renderOrdersList,
    viewHistoryReceipt,
    reorderHistory,
    openB2bModal,
    closeB2bModal,
    resetB2bModal,
    submitB2bQuote,
    goToPayment,
    backToStep1,
    completePayment,
    copyUpiId,
    downloadUpiQr,
    togglePrepaidCoupon,
    validateUtrInput,
    rateCheckout,
    launchUpiApp,
    sendOrderToWhatsApp,
    viewReceiptFromOrder,
    downloadReceiptPDF,
    downloadReceiptSlip,
    clearSearch: function () {
      currentSearchQuery = '';
      const inp = document.getElementById('catalogSearchInput');
      if (inp) inp.value = '';
      filterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
      renderProducts('all', '');
    }
  };


  /* --------------------------------------------------------------------------
     12. SCROLL-DRIVEN POURING ALMOND PACKET & STORE GALLERY INTERACTIVITY
     -------------------------------------------------------------------------- */
  (function initAlmondPourScroll() {
    const hero = document.getElementById('hero');
    const packet = document.getElementById('heroPourPacket');
    const spoutAnchor = document.getElementById('almondSpoutAnchor');
    const cascade = document.getElementById('almondCascade');
    if (!hero || !packet || !cascade) return;

    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kernelSprites = [
      'assets/almond_1.webp',
      'assets/almond_2.webp',
      'assets/almond_3.webp',
      'assets/almond_4.webp'
    ];

    const particles = [];
    const specs = [
      { offset: 0.00, vx: -22,  vy: 430, rot0: -25, rot1: 280, size: 40 },
      { offset: 0.04, vx: -96,  vy: 470, rot0: 15,  rot1: -310, size: 43 },
      { offset: 0.08, vx: 18,   vy: 440, rot0: 45,  rot1: 350, size: 37 },
      { offset: 0.12, vx: -158, vy: 510, rot0: -45, rot1: 290, size: 42 },
      { offset: 0.16, vx: -58,  vy: 540, rot0: 80,  rot1: -260, size: 39 },
      { offset: 0.20, vx: -132, vy: 580, rot0: -10, rot1: 390, size: 38 },
      { offset: 0.24, vx: -8,   vy: 560, rot0: 60,  rot1: -340, size: 41 },
      { offset: 0.28, vx: -195, vy: 520, rot0: -70, rot1: 320, size: 38 },
      { offset: 0.32, vx: -82,  vy: 610, rot0: 20,  rot1: -290, size: 41 },
      { offset: 0.36, vx: -36,  vy: 640, rot0: -35, rot1: 390, size: 44 },
      { offset: 0.40, vx: -168, vy: 620, rot0: 95,  rot1: -330, size: 38 },
      { offset: 0.44, vx: -116, vy: 670, rot0: -50, rot1: 280, size: 41 },
      { offset: 0.48, vx: 12,   vy: 590, rot0: 30,  rot1: -410, size: 36 },
      { offset: 0.52, vx: -215, vy: 580, rot0: -85, rot1: 340, size: 36 },
      { offset: 0.56, vx: -68,  vy: 690, rot0: 45,  rot1: -290, size: 42 },
      { offset: 0.60, vx: -144, vy: 700, rot0: -20, rot1: 420, size: 39 },
      { offset: 0.64, vx: -20,  vy: 720, rot0: 70,  rot1: -350, size: 38 },
      { offset: 0.68, vx: -186, vy: 660, rot0: -60, rot1: 310, size: 42 },
      { offset: 0.72, vx: -102, vy: 735, rot0: 35,  rot1: -280, size: 39 },
      { offset: 0.76, vx: -46,  vy: 750, rot0: -40, rot1: 360, size: 40 },
      { offset: 0.80, vx: -154, vy: 760, rot0: 55,  rot1: -320, size: 39 },
      { offset: 0.84, vx: -78,  vy: 775, rot0: -30, rot1: 380, size: 41 },
      { offset: 0.88, vx: -10,  vy: 700, rot0: 65,  rot1: -360, size: 37 },
      { offset: 0.92, vx: -176, vy: 785, rot0: -75, rot1: 300, size: 38 },
      { offset: 0.96, vx: -124, vy: 800, rot0: 25,  rot1: -340, size: 41 },
      { offset: 1.00, vx: -54,  vy: 790, rot0: -55, rot1: 400, size: 39 },
      { offset: 1.04, vx: -205, vy: 735, rot0: 50,  rot1: -280, size: 37 },
      { offset: 1.08, vx: -94,  vy: 815, rot0: -15, rot1: 350, size: 40 }
    ];

    specs.forEach((sp, i) => {
      const img = document.createElement('img');
      img.src = kernelSprites[i % kernelSprites.length];
      img.alt = '';
      img.className = 'falling-almond';
      img.style.width = sp.size + 'px';
      cascade.appendChild(img);
      particles.push({ el: img, ...sp });
    });

    const trioLeft = document.querySelector('#heroTrio0 .hero__bag--l');
    const trioRight = document.querySelector('#heroTrio0 .hero__bag--r');
    const tearTop = document.getElementById('pouchTearTopImg');
    const mouthGap = document.getElementById('pouchMouthGap');
    const cutSeam = document.getElementById('pouchCutSeam');
    const scissor = document.getElementById('pouchScissor');
    const siteNav = document.querySelector('.site-nav');
    const topBar = document.querySelector('.top-announcement-bar');

    let rafPending = false;
    function updatePour() {
      rafPending = false;
      if (siteNav) {
        const barBottom = topBar ? Math.max(0, Math.ceil(topBar.getBoundingClientRect().bottom)) : 0;
        siteNav.style.top = barBottom + 'px';
      }

      const heroRect = hero.getBoundingClientRect();
      const scrollDistance = Math.max(380, hero.offsetHeight * 0.88);
      const rawScroll = window.scrollY || window.pageYOffset || 0;
      const progress = Math.max(0, Math.min(1.42, rawScroll / scrollDistance));

      if (prefersReduced || heroRect.bottom < -120 || !document.getElementById('heroTrio0')?.classList.contains('is-active')) {
        packet.style.transform = '';
        if (tearTop) { tearTop.style.transform = ''; tearTop.style.opacity = ''; }
        if (mouthGap) { mouthGap.style.opacity = '0'; }
        if (cutSeam) { cutSeam.style.opacity = '0'; cutSeam.style.transform = 'scaleX(0)'; }
        if (scissor) { scissor.style.left = '2%'; scissor.style.opacity = '0.92'; scissor.style.transform = 'translate(-25%, -50%)'; }
        if (trioLeft) trioLeft.style.opacity = '';
        if (trioRight) trioRight.style.opacity = '';
        particles.forEach(p => { p.el.style.opacity = '0'; });
        return;
      }

      const vw = window.innerWidth;
      const isMobile = vw <= 767;
      const isSplit = vw > 767 && vw <= 1120;

      // Stage 1 (progress 0 -> 0.28): Scissor slices cleanly across the printed 14.5% tear notch
      const cutPct = Math.max(0, Math.min(1, progress / 0.28));
      // Stage 2 (progress 0.22 -> 0.42): Cut pouch top strip peels off & opening appears
      const peelPct = Math.max(0, Math.min(1, (progress - 0.22) / 0.20));
      // Stage 3 (progress 0.30 -> 1.42): Pouch tilts deeply & almonds pour out of the newly cut mouth
      const tiltEase = Math.max(0, Math.min(1, (progress - 0.28) / 0.68));
      const arc = Math.sin(tiltEase * Math.PI * 0.5);
      const preTilt = Math.min(1, progress / 0.28) * -6;
      const angle = preTilt - arc * 70;
      const shiftX = -arc * (isMobile ? 10 : isSplit ? 16 : 22);
      const shiftY = isMobile
        ? Math.min(42, Math.max(0, rawScroll) * 0.12)
        : isSplit
          ? Math.min(68, Math.max(0, rawScroll) * 0.18)
          : Math.min(92, Math.max(0, rawScroll) * 0.22);
      const scale = 1 - arc * 0.05;
      packet.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`;

      if (scissor) {
        const sLeft = 2 + cutPct * 92;
        const snipAng = progress > 0.01 && cutPct < 1 ? Math.sin(cutPct * Math.PI * 8) * 14 : 0;
        const sOp = progress <= 0.28 ? 0.96 : Math.max(0, 1 - (progress - 0.28) / 0.08);
        scissor.style.left = `${sLeft.toFixed(1)}%`;
        scissor.style.opacity = String(sOp);
        scissor.style.transform = `translate(-25%, -50%) rotate(${snipAng.toFixed(1)}deg)`;
      }
      if (cutSeam) {
        const seamOp = progress > 0.01 && progress < 0.42 ? Math.min(1, cutPct * 1.4) * (1 - peelPct * 0.8) : 0;
        cutSeam.style.opacity = String(Math.max(0, seamOp));
        cutSeam.style.transform = `scaleX(${cutPct.toFixed(3)})`;
      }
      if (tearTop) {
        const tx = peelPct * 24;
        const ty = -peelPct * 54;
        const trot = peelPct * 18;
        tearTop.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${trot.toFixed(1)}deg)`;
        tearTop.style.opacity = String(Math.max(0, 1 - peelPct * 1.18));
      }
      if (mouthGap) {
        mouthGap.style.opacity = String(peelPct.toFixed(2));
        mouthGap.style.transform = `scaleY(${(0.2 + peelPct * 1.05).toFixed(2)})`;
      }

      const sideFade = Math.max(0.22, 1 - tiltEase * 0.82);
      if (trioLeft) trioLeft.style.opacity = String(sideFade);
      if (trioRight) trioRight.style.opacity = String(sideFade);

      // Exact rotated coordinates of the freshly cut pouch opening
      let mouthX, mouthY;
      if (spoutAnchor) {
        const sRect = spoutAnchor.getBoundingClientRect();
        mouthX = sRect.left - heroRect.left;
        mouthY = sRect.top - heroRect.top;
      } else {
        const pRect = packet.getBoundingClientRect();
        mouthX = (pRect.left - heroRect.left) + pRect.width * 0.24;
        mouthY = (pRect.top - heroRect.top) + pRect.height * 0.28;
      }
      const spreadScale = isMobile ? 0.56 : isSplit ? 0.78 : 1;
      const dropScale = isMobile ? 0.52 : isSplit ? 0.75 : 1;
      const pourPhase = Math.max(0, (progress - 0.34) * 2.15);

      particles.forEach(p => {
        const stream = pourPhase - p.offset;
        if (stream <= 0.01) {
          p.el.style.opacity = '0';
          return;
        }
        const cycleT = stream % 1;
        const gravityT = cycleT * cycleT;
        const px = mouthX + p.vx * spreadScale * Math.pow(cycleT, 0.84) - (p.size / 2);
        const py = mouthY + (10 * cycleT + p.vy * (0.28 * cycleT + 0.72 * gravityT)) * dropScale;
        const rot = p.rot0 + p.rot1 * cycleT;
        const pScale = (isMobile ? 0.76 : isSplit ? 0.88 : 1) * (0.72 + Math.min(0.42, cycleT * 0.45));
        const fadeIn = Math.min(1, cycleT * 9);
        const fadeOut = cycleT > 0.84 ? Math.max(0, 1 - (cycleT - 0.84) / 0.16) : 1;
        p.el.style.opacity = String(fadeIn * fadeOut * 0.98);
        p.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${pScale.toFixed(2)})`;
      });
    }

    function schedulePour() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updatePour);
      }
    }

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('scroll', schedulePour, { passive: true });
      window.addEventListener('resize', schedulePour, { passive: true });
      document.querySelectorAll('.hero__trio-tab').forEach(tab => {
        tab.addEventListener('click', schedulePour);
      });
      updatePour();
    }
  })();

    /* Dynamic Render & Filter for All 6 Verified Retail Stores */
  const STORES_DATA = [{"city": "jodhpur", "name": "Shastri Nagar, Jodhpur", "badge": "Flagship Experience", "rating": 4.9, "reviews": 512, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-068683.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-068683.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-067965.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-066969.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-066273.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-shastri-nagar-jodhpur-065503.webp"], "addr": "Jaljog Circle, Sindhi Colony, Sector-E, Shastri Nagar, Jodhpur, Rajasthan 344001", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+91 94608 12233", "tel": "+919460812233", "wa": "919460812233", "amenities": ["Flagship Experience Counter", "Custom Marriage & Corporate Hampers", "100% Organic & Lab-Tested Certification", "AC Showroom & Live Tasting Bar"], "mapUrl": "https://maps.app.goo.gl/nbT9gJzvj2bd4zwx7?g_st=iw", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Jaljog+Circle%2C+Sindhi+Colony%2C+Sector-E%2C+Shastri+Nagar%2C+Jodhpur%2C+Rajasthan+344001&t=&z=14&ie=UTF8&iwloc=&output=embed"}, {"city": "jaipur", "name": "Tonk Road, Jaipur", "badge": "Express Experience", "rating": 4.9, "reviews": 342, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/stores/dry-fruit-shop-tonk-road-jaipur/1786509550646_Dry_Fruit_Shop___Tonk_Road__Jaipur.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/stores/dry-fruit-shop-tonk-road-jaipur/1786509550646_Dry_Fruit_Shop___Tonk_Road__Jaipur.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-tonk-road-jaipur-585879.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-tonk-road-jaipur-587012.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-tonk-road-jaipur-587928.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-tonk-road-jaipur-588846.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-tonk-road-jaipur-589978.webp"], "addr": "Shop No. 56-57, Gopalpura Mod, Plot No. AA-16A, Tonk Rd, below Ishwa IVF, near Gopalpura, Jai Ambey Nagar, Jaipur, Rajasthan 302018", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+91 78787 31038", "tel": "+917878731038", "wa": "917878731038", "amenities": ["In-Store Live Tasting Counter", "Custom Corporate & Marriage Gift Desk", "100% Organic & Lab-Tested Certification", "AC Showroom & Hygienic Packaging"], "mapUrl": "https://maps.app.goo.gl/k5QWvvPnPH3kmzet7?g_st=iw", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Shop+No.+56-57%2C+Gopalpura+Mod%2C+Plot+No.+AA-16A%2C+Tonk+Rd%2C+below+Ishwa+IVF%2C+near+Gopalpura%2C+Jai+Ambey+Nagar%2C+Jaipur%2C+Rajasthan+302018&t=&z=14&ie=UTF8&iwloc=&output=embed"}, {"city": "jaipur", "name": "Vaishali Nagar, Jaipur", "badge": "Premium Store", "rating": 4.8, "reviews": 289, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-694512.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-694512.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-693389.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-691748.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-690620.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-689312.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-vaishali-nagar-jaipur-688154.webp"], "addr": "Plot No. 4 A 5, Gandhi Path Rd, Acharya Vinoba Bhave Nagar, Nemi Nagar, Vaishali Nagar, Jaipur, Rajasthan 302021", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+91 70146 41319", "tel": "+917014641319", "wa": "917014641319", "amenities": ["In-Store Live Tasting Counter", "Custom Gift Hamper Customization", "AC Showroom & Hygienic Packing", "Same-Day Express Local Delivery"], "mapUrl": "https://maps.app.goo.gl/kJG3Rxb43TLQcnTv7?g_st=iw", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Plot+No.+4+A+5%2C+Gandhi+Path+Rd%2C+Acharya+Vinoba+Bhave+Nagar%2C+Nemi+Nagar%2C+Vaishali+Nagar%2C+Jaipur%2C+Rajasthan+302021&t=&z=14&ie=UTF8&iwloc=&output=embed"}, {"city": "jodhpur", "name": "Ratanada, Jodhpur", "badge": "Premium Store", "rating": 4.8, "reviews": 215, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-434362.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-434362.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-433413.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-426562.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-432262.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-431363.webp", "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/dry-fruit-shop-ratanada-jodhpur-430121.webp"], "addr": "Dry Fruit Farm, Circuit House Rd, opp. LIC, Hanwant Nagar, Ratanada, Jodhpur, Rajasthan 342001", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+91 78787 50379", "tel": "+917878750379", "wa": "917878750379", "amenities": ["In-Store Live Tasting Counter", "Custom Corporate & Marriage Gift Desk", "AC Showroom & Vacuum Packaging", "Same-Day Express Local Delivery"], "mapUrl": "https://maps.app.goo.gl/dXFUZkasJzjsWSy37?g_st=iw", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Dry+Fruit+Farm%2C+Circuit+House+Rd%2C+opp.+LIC%2C+Hanwant+Nagar%2C+Ratanada%2C+Jodhpur%2C+Rajasthan+342001&t=&z=14&ie=UTF8&iwloc=&output=embed"}, {"city": "jaipur", "name": "Mansarovar, Jaipur", "badge": "Flagship Store", "rating": 4.9, "reviews": 340, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/1792501616480_unnamed__5_.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/gallery/1792501616480_unnamed__5_.webp"], "addr": "Bus Stand, Madhyam Marg, near Pardafaash, opp. KV5, Ward 27, Mansarovar Sector 8, Mansarovar, Jaipur, Rajasthan 302020", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+917852841689", "tel": "+917852841689", "wa": "917852841689", "amenities": ["In-Store Tasting Bar", "AC Showroom", "Free Parking"], "mapUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Bus+Stand%2C+Madhyam+Marg%2C+near+Pardafaash%2C+opp.+KV5%2C+Ward+27%2C+Mansarovar+Sector+8%2C+Mansarovar%2C+Jaipur%2C+Rajasthan+302020", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Bus+Stand%2C+Madhyam+Marg%2C+near+Pardafaash%2C+opp.+KV5%2C+Ward+27%2C+Mansarovar+Sector+8%2C+Mansarovar%2C+Jaipur%2C+Rajasthan+302020&t=&z=14&ie=UTF8&iwloc=&output=embed"}, {"city": "jaipur", "name": "Nirman Nagar, Jaipur", "badge": "Flagship Store", "rating": 4.9, "reviews": 340, "mainImg": "https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/stores/dry-fruit-shop-nirman-nagar-jodhpur/1792501466937_unnamed__4_.webp", "thumbs": ["https://cpstzrefhwjievvxnakz.supabase.co/storage/v1/object/public/product-images/stores/dry-fruit-shop-nirman-nagar-jodhpur/1792501466937_unnamed__4_.webp"], "addr": "Shree Gurukripa Library, Near, Kings Rd, Block A, Nirman Nagar, Jaipur, Rajasthan 302019", "hours": "Mon - Sun: 10:00 AM - 9:00 PM", "phone": "+919351118110", "tel": "+919351118110", "wa": "919351118110", "amenities": ["In-Store Tasting Bar", "AC Showroom", "Free Parking"], "mapUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Shree+Gurukripa+Library%2C+Near%2C+Kings+Rd%2C+Block+A%2C+Nirman+Nagar%2C+Jaipur%2C+Rajasthan+302019", "embedUrl": "https://maps.google.com/maps?q=Dry+Fruit+Farm+Shree+Gurukripa+Library%2C+Near%2C+Kings+Rd%2C+Block+A%2C+Nirman+Nagar%2C+Jaipur%2C+Rajasthan+302019&t=&z=14&ie=UTF8&iwloc=&output=embed"}];

  (function initStoresInteractive() {
    const storesGrid = document.getElementById('storesGrid');
    if (storesGrid && STORES_DATA.length) {
      storesGrid.innerHTML = STORES_DATA.map(st => {
        const thumbsHtml = st.thumbs.length > 1
          ? `<div class="loc-card__thumbs" aria-label="Store gallery photos">${st.thumbs.map((u, idx) => `<img src="${u}" alt="${escHtml(st.name)} view ${idx + 1}" class="loc-card__thumb${idx === 0 ? ' is-active' : ''}" loading="lazy" decoding="async" data-full="${u}">`).join('')}</div>`
          : '';
        const amenitiesHtml = st.amenities.map(a => `<span class="loc-card__amenity">✓ ${escHtml(a)}</span>`).join('');
        const waText = encodeURIComponent(`Hello Dry Fruit Farm! I want to inquire about ${st.name} outlet.`);
        return `
          <article class="loc-card" data-city="${st.city}">
            <div>
              <div class="loc-card__media">
                <img src="${st.mainImg}" alt="Dry Fruit Farm ${escHtml(st.name)}" class="loc-card__main-img" loading="lazy" decoding="async">
                <div class="loc-card__overlay">
                  <span class="loc-card__badge-tl">📍 ${escHtml(st.badge)}</span>
                  <span class="loc-card__rating-tr">★ ${st.rating} · ${st.reviews}</span>
                </div>
              </div>
              ${thumbsHtml}
              <h3>${escHtml(st.name)}</h3>
              <p>
                <b>Address:</b> ${escHtml(st.addr)}<br>
                <b>Hours:</b> ${escHtml(st.hours)}<br>
                <b>Phone:</b> <a href="tel:${st.tel}" style="color:var(--ac);text-decoration:underline;font-weight:700;">${escHtml(st.phone)}</a>
              </p>
              <div class="loc-card__amenities">${amenitiesHtml}</div>
              <div class="loc-card__map">
                <iframe src="${st.embedUrl}" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Dry Fruit Farm ${escHtml(st.name)} Map"></iframe>
              </div>
            </div>
            <div class="loc-card__actions">
              <a href="${st.mapUrl}" target="_blank" rel="noopener" class="button-039">
                <span>Directions</span>
              </a>
              <a href="tel:${st.tel}" class="button-039" data-theme="dark">
                <span>Call Store</span>
              </a>
              <a href="https://wa.me/${st.wa}?text=${waText}" target="_blank" rel="noopener" class="button-039" style="background:#25D366;color:#fff;border-color:#128C7E;">
                <span>WhatsApp</span>
              </a>
            </div>
          </article>
        `;
      }).join('');
    }

    const storeFilterBtns = document.querySelectorAll('.store-filter-btn');
    const storeCards = document.querySelectorAll('#storesGrid .loc-card');
    if (storeFilterBtns.length && storeCards.length) {
      storeFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          storeFilterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const city = btn.getAttribute('data-store-city') || 'all';
          storeCards.forEach(card => {
            const match = city === 'all' || card.getAttribute('data-city') === city;
            card.style.display = match ? 'flex' : 'none';
          });
        });
      });
    }

    document.querySelectorAll('.loc-card__thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const card = thumb.closest('.loc-card');
        if (!card) return;
        const mainImg = card.querySelector('.loc-card__main-img');
        const fullSrc = thumb.getAttribute('data-full');
        if (mainImg && fullSrc) mainImg.src = fullSrc;
        card.querySelectorAll('.loc-card__thumb').forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
      });
    });
  })();

  // Initial load
  renderProducts('all');
  updateCartUI();

})();
