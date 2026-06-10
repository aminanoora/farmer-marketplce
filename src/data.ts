import { Farmer, Product, Category } from "./types";

export const categories: Category[] = [
  {
    id: "vegetables",
    name: "Vegetables",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Q-U-A9tJLe-BjgcRIMtmbxU2cFZ4CaUhnGkYK9uEeN24okLwHb-DmVv6tEcWce3PFWbXMyLiwJBia1bv3iH4cle6bpDr7wSOWtg3pgqwkqdJW7uGp2is3R6a5OOFEbDYZ4TJJqoeh5ls1E1AU11msrCe3ElIFbLdYK7LvibfqpYt8siiKtgcILp8_q7Vl_8I2wlh3ilPXk4rJk9S1oj8PWWH9hckAUEMa9VXAZFJw7leZ9Ig11UAd6ZloqYn3XNOEfAaeVctGDF9"
  },
  {
    id: "fruits",
    name: "Fruits",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDejjWql7xk0lfrIVdKAiQJfaui_9F3GCcjk1PdEga-EQAGcmX0IVPdnQflm-aI4IZBoczzanyH3D17wC-wIIoPvjTmC0TWZqF4qy5jyEDL1rQMWxkOZrmwmJ9DbFlhp-3q7KKerSWAW0j9Tak73iOXvPNKdCytTMCBKNfyJkXTSAUbXL9_MJcloscSsFjCfFoIQ1MW-ARNxFdnwJ24P3AUhMSOQNjO8PypLLe9iwnt22_MNOJhKR86J8ZQFBLae_bMQCYN1z3K-5WG"
  },
  {
    id: "dairy",
    name: "Dairy",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCpWQdq-8F9y8MgauFeH2PaoiF7PoG7MHRKxXqI2qNK9YvG9di9bIRynotR-hKNtuysz-Qr3ceHqoJktxOx8NE9ybaEEeDkC07O_rwEniXkqIGvnJ1AFOmFWG8he7Pl8ONOy-tmpOejiek5jXuyZ_QotQfQOybTnI-Y1XwbdwsaXhQnoKy5Gn2bKPwbTjXHs8rAVakBS-oc5cGO85hR_m8G2O9_rUrB_9_fQw2NDJPJMGqia7RbWiK1klMINXJn_kQBn_B4KBX83ca"
  },
  {
    id: "grains",
    name: "Grains",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHM48Y6vrNZUcJ2z0cdcsG5aTh9U8e3P563q12TST3zHMTEDbMuPVPDvv-vOLVCFjDB9WB6vPbPUSsz63kvufPdzmvNQXoOvsv3jyrAex6-YgeE6ncLn0XMGShmCX57s_UgIFHmWHdprsDIPxmYk8BBLrdx5wjnglKjqkP7RnjX4jwA-AES7_vjpY_R7w0GljmWEvL0y912bJyAiVC9uXZK3RLmtX0Wf8o4ckGCKicDsEpgxIloaALYG-ZbKCe3nPWRZY0cV03JwF2"
  }
];

export const farmers: Farmer[] = [
  {
    id: "ramesh",
    name: "Ramesh Kumar",
    farmName: "Green Acres Farm",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdGM1zJGLosreb9CMjOzhSrTj2-W6OF7pW3FGhUL_ervk3y7ei8ZTptMzafO6uZEsRC70S0UFMx7pOexuqm8YSdZTmBtVsRmjp_XXaxf7X38h2C1FPWOnthw8oDv-rflKKHcbHikLBtM_-g9FjQmLzStFMEEy3CgR4DIqNR2tUa83siyw9cI144kUYiRa71r1WxKbXdk5DG5K_kdO-GR8j2vl5ZNeUYXe6mniEp3SLPwiQCMfrCpgICPUdHyV_gvGuXCx_ANlkW-3Z",
    badges: ["ORGANIC", "VERIFIED"],
    bio: "Ramesh has been practice-cultivator of high-yield biological vegetables since 1998. He believes in minimal tillage and direct organic feeding to soils. His potatoes and greens are rich in trace dietary nutrients.",
    location: "Punjab, India (4.2 km away)",
    rating: 4.8,
    joined: "Member since 2018",
    totalSales: 1450,
    isVerified: true,
    speciality: "Tubers & Leafy Greens"
  },
  {
    id: "sunita",
    name: "Sunita Devi",
    farmName: "Sunrise Orchards",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCofkNzmpKFjpL5dzbWwXsphr3Ncveh9m7Aox7LyegF5gOj_p9q-6m54055ZAq7tYRd0U5J_Snhn9g-oJcu7A1DBFQiA4mkFP5Qdh5xQ7-teaZq5_ZgxevkfNLPsCPrmotaCanukd8Nq3MKSe1ODyzkYfo7wZzCzLF10FVoJBgYzFtXcpH3PT9By6vMAUdpObq26Gkwr5HgkKhSm74Guh8wGRgXhDZrC-MO_PS48YX5YJQApIOV7YKVBAVzVJC_Ub2OzfG7yWZ0ip-4",
    badges: ["ORGANIC", "AWARDED"],
    bio: "Sunita specializes in heirloom high-color fruit cultivars and clean-green open pod vegetables. Sunrise Orchards uses gravity-fed drip hydration system ensuring optimal crop taste and premium minerals content.",
    location: "Himachal Pradesh, India (8.5 km away)",
    rating: 4.9,
    joined: "Member since 2020",
    totalSales: 2100,
    isVerified: true,
    speciality: "Heirloom Carrots & Climatic Fruit"
  },
  {
    id: "harpreet",
    name: "Harpreet Singh",
    farmName: "Golden Plains Farm",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8WfbFJS8wVmDz8Fw4W2cxdb35-nhJVRnavTqR9fZxSmbb99LhmWFCenvC4MHeKCIZCDbCZyJK-uhTSYpTqVobAqwqCTFFKgDzISyghTBlstIAKFHLn2GHGIY99YRfIXlSNjVuB4XVsrqq0RfyQOMplP-ItYx0-CDpp1_FxnLbw89tfqiZikyMvSuEvxQaKUe5UYuIXfUhy1EXhfOQqd7zYi52IBkkXr9b0suK2AdnlEvcrJ8VuQrDhdBiIXgAOVRFJlL6l_Q9ZCye",
    badges: ["NATURAL", "TOP RATED"],
    bio: "Harpreet is a third-generation farmer of wheat, staples and nutritious visual dynamic fruits near the riversides. He works hard with local cooperatives to educate younger families about natural pest containment without chemical sprays.",
    location: "Haryana, India (3.1 km away)",
    rating: 4.7,
    joined: "Member since 2019",
    totalSales: 3200,
    isVerified: true,
    speciality: "Grains & Soft Fruits"
  }
];

export const products: Product[] = [
  {
    id: "potatoes",
    name: "Farm Fresh Potatoes",
    price: 45,
    unit: "kg",
    category: "vegetables",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCIcLAxmLxDAyjBs8NGsa2qKrfsmILNxFotZVowumhkBYEa9SaNjIBY8yGtdjrs3w5ugzeBSmrm3waT0TaCts7qqTixmYX4aYMdvaNBa-o2JZbOaPv_IQUASH3r3acVxEWfIseGdcdtO4vmriVbhy7TO5VS1lGoeSU7e5T2nV_3wDesnM5Jh7NmGjYOYMeAhlph0zRoiuvRqd6uaXCODG8UXZZCT4eHENhbcSsE2Vk_xELMnDmnpPmnGT3o3UygANMbSNlhP7Q1qdi",
    farmerId: "ramesh",
    tags: ["Organic", "In Stock"],
    inStock: true,
    isOrganic: true,
    isNearby: true,
    isNew: false,
    rating: 4.7,
    description: "These organic red-skinned potatoes are harvested fresh with trace dark nutrient-rich soils clinging to them. Excellent for boiling, baking, and rich mashes."
  },
  {
    id: "carrots",
    name: "Crunchy Carrots",
    price: 30,
    unit: "kg",
    category: "vegetables",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu9bLswp55CQaU-XdTtZJK8wIJoP8PSTWAMj1vjzqUZPxU0wMoPTVlpkxR0RFzplP57KgqkzbL8YyL5Z1NBBKBtC4CFMdg9ZOCimJtQb0kWB0LPyrRTFTDBBmUzSBbtq4M5gv8UeznEwqLZO4MEAnVKLjBYCGTy5rR2k-0JqdpXMARHwghQJzYFTgByrH1f5bAKc9UxQM8bwCoJr_oBoaKN-klLBeg1LEhDqdR60ZKX0JhH2wWmR8Mp-LDY9St3-lqjpF_ihS-5pZ3",
    farmerId: "sunita",
    tags: ["Organic"],
    inStock: true,
    isOrganic: true,
    isNearby: false,
    isNew: true,
    rating: 4.9,
    description: "Vibrant rich orange carrots still with crisp green leafy stalks attached. Perfectly sweet and highly crunchy, great for health juices and raw snacks."
  },
  {
    id: "bananas",
    name: "Seasonal Bananas",
    price: 60,
    unit: "doz",
    category: "fruits",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1p5pVf8vzihNFF1uPWFkJLIsSdheRtndnEEGgxh3NEdCoJLETs2tyyjXlY4NPhl63gZBaLppkobSb4yMvtZ1PPnRzb1HemJJWnhFPF3oipndkrr7OhQscnC5E1a1S4e0VTHzVI5HdpzN96kcbLh5mS6a7MD2_-kEBw_7BDpN_qcE5577CIom7tLVWWWbvRCo13hTQ9Y_03Q6nRsPFVVF_wFD1Bz9PMv6eIO6vFgKehjsVZy-TzQ03vbbE_i5EMIkw_H9utPlzRZCk",
    farmerId: "harpreet",
    tags: ["Natural"],
    inStock: true,
    isOrganic: false,
    isNearby: true,
    isNew: false,
    rating: 4.6,
    description: "A bunch of perfectly sun-ripened local bananas with deep creamy sweetness. Loaded with energy and minerals."
  },
  {
    id: "peas",
    name: "Sweet Green Peas",
    price: 80,
    unit: "kg",
    category: "vegetables",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBweCr-PmlIReRVuYhPmNI9XTKoUQTJysdp7KvKHROy-l1UxMGzFwYG3288uR__56lULr1NyLc8AztwBzItM3mMQiyVyuMtDanxWN0oDazrQst4_5w-r_XJQvyIbIswGRLHuLOIij4I0YhTuHa_r30aHyJ_ZTb3JHDIFDSDLkQcZ-eKwEgkoFLUbZDwna-rtLy-0jTLYKHS_8pjJ8Iu3zwFkZITxmDs4rtObud6u3PJqxfCnbNgmm30b7coK51YolX0gl41UbukN-_C",
    farmerId: "sunita",
    tags: ["Organic"],
    inStock: true,
    isOrganic: true,
    isNearby: false,
    isNew: false,
    rating: 4.8,
    description: "Plump, juicy, glistening green peas shelled and bundled in breathable crates from Sunrise Orchards. Crisp, sweet natural flavor."
  },
  // Additional items that load when "Load More" is clicked, or selected by filtering tabs
  {
    id: "mangoes",
    name: "Seasonal Alphonso Mangoes",
    price: 250,
    unit: "kg",
    category: "fruits",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDejjWql7xk0lfrIVdKAiQJfaui_9F3GCcjk1PdEga-EQAGcmX0IVPdnQflm-aI4IZBoczzanyH3D17wC-wIIoPvjTmC0TWZqF4qy5jyEDL1rQMWxkOZrmwmJ9DbFlhp-3q7KKerSWAW0j9Tak73iOXvPNKdCytTMCBKNfyJkXTSAUbXL9_MJcloscSsFjCfFoIQ1MW-ARNxFdnwJ24P3AUhMSOQNjO8PypLLe9iwnt22_MNOJhKR86J8ZQFBLae_bMQCYN1z3K-5WG",
    farmerId: "sunita",
    tags: ["Organic", "Featured"],
    inStock: true,
    isOrganic: true,
    isNearby: false,
    isNew: true,
    rating: 4.95,
    description: "The king of mangoes. Organic, honey-sweet, fiber-free fruits handpicked carefully from Himachal sunhills."
  },
  {
    id: "spinach",
    name: "Fresh Spinach Bunches",
    price: 35,
    unit: "bundle",
    category: "vegetables",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Q-U-A9tJLe-BjgcRIMtmbxU2cFZ4CaUhnGkYK9uEeN24okLwHb-DmVv6tEcWce3PFWbXMyLiwJBia1bv3iH4cle6bpDr7wSOWtg3pgqwkqdJW7uGp2is3R6a5OOFEbDYZ4TJJqoeh5ls1E1AU11msrCe3ElIFbLdYK7LvibfqpYt8siiKtgcILp8_q7Vl_8I2wlh3ilPXk4rJk9S1oj8PWWH9hckAUEMa9VXAZFJw7leZ9Ig11UAd6ZloqYn3XNOEfAaeVctGDF9",
    farmerId: "ramesh",
    tags: ["Organic"],
    inStock: true,
    isOrganic: true,
    isNearby: true,
    isNew: true,
    rating: 4.75,
    description: "Vibrant, crisp green spinach bundles hydro-cleaned and ready for healthy curries or rich raw salads."
  },
  {
    id: "milk",
    name: "Warm Farm Pure Milk",
    price: 65,
    unit: "L",
    category: "dairy",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCpWQdq-8F9y8MgauFeH2PaoiF7PoG7MHRKxXqI2qNK9YvG9di9bIRynotR-hKNtuysz-Qr3ceHqoJktxOx8NE9ybaEEeDkC07O_rwEniXkqIGvnJ1AFOmFWG8he7Pl8ONOy-tmpOejiek5jXuyZ_QotQfQOybTnI-Y1XwbdwsaXhQnoKy5Gn2bKPwbTjXHs8rAVakBS-oc5cGO85hR_m8G2O9_rUrB_9_fQw2NDJPJMGqia7RbWiK1klMINXJn_kQBn_B4KBX83ca",
    farmerId: "ramesh",
    tags: ["Pure"],
    inStock: true,
    isOrganic: false,
    isNearby: true,
    isNew: false,
    rating: 4.88,
    description: "Whole, cream-rich raw milk from pasteure-grazed cattle. Double strained and served cold in a traditional glass jar."
  },
  {
    id: "lentils",
    name: "Premium Red Lentils",
    price: 110,
    unit: "kg",
    category: "grains",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHM48Y6vrNZUcJ2z0cdcsG5aTh9U8e3P563q12TST3zHMTEDbMuPVPDvv-vOLVCFjDB9WB6vPbPUSsz63kvufPdzmvNQXoOvsv3jyrAex6-YgeE6ncLn0XMGShmCX57s_UgIFHmWHdprsDIPxmYk8BBLrdx5wjnglKjqkP7RnjX4jwA-AES7_vjpY_R7w0GljmWEvL0y912bJyAiVC9uXZK3RLmtX0Wf8o4ckGCKicDsEpgxIloaALYG-ZbKCe3nPWRZY0cV03JwF2",
    farmerId: "harpreet",
    tags: ["Natural"],
    inStock: true,
    isOrganic: false,
    isNearby: true,
    isNew: false,
    rating: 4.7,
    description: "Hand-graded, high-solubility split red lentils packed with clean agricultural proteins and fiber."
  }
];
