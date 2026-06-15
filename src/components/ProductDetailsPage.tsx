import { useState, useEffect, FormEvent } from "react";
import { Product, Farmer } from "../types";
import { products, farmers } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Leaf, Star, Check, ShieldCheck, Truck, PackageCheck, 
  Trash2, ShoppingCart, User, Plus, Minus, Send, Sparkles, AlertCircle, Heart
} from "lucide-react";

interface ProductDetailsPageProps {
  productId: string;
  onBackToHome: () => void;
  onBackToAllProducts: (categoryId?: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewFarmerProfile: (farmer: Farmer) => void;
  onNavigateToProduct: (productId: string) => void;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  productsList?: Product[];
}

interface CustomReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export default function ProductDetailsPage({
  productId,
  onBackToHome,
  onBackToAllProducts,
  onAddToCart,
  onViewFarmerProfile,
  onNavigateToProduct,
  wishlist,
  onToggleWishlist,
  onBuyNow,
  productsList,
}: ProductDetailsPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const activeProducts = productsList || products;

  // Find product
  const product = activeProducts.find((p) => p.id === productId) || activeProducts[0];

  // Map farmer details
  const farmer = farmers.find((f) => f.id === product.farmerId) || farmers[0];

  // Helper for mock reviews state per product
  const [localReviews, setLocalReviews] = useState<Record<string, CustomReview[]>>({
    potatoes: [
      { id: "p1", author: "Karan Singh", rating: 5, date: "2 days ago", comment: "These are extremely high-quality red potatoes. Thin skins, rich flavor and they cooked up beautifully. Will buy weekly." },
      { id: "p2", author: "Deepika R.", rating: 4, date: "1 week ago", comment: "Good quality potatoes, fresh dirt still attached which proves they are fresh out of the soil. Highly recommend." }
    ],
    carrots: [
      { id: "c1", author: "Seema Verma", rating: 5, date: "3 days ago", comment: "Incredibly sweet carrots! Even my children loved eating them raw. The green stalks were fresh and leafy." },
      { id: "c2", author: "Vijay K.", rating: 5, date: "10 days ago", comment: "Super crisp carrots. Great for juicing or putting in salads. Will purchase again." }
    ],
    bananas: [
      { id: "b1", author: "Aditya Gupta", rating: 4, date: "5 days ago", comment: "Sweet and perfectly ripened. They were clean and didn't have any chemical smell unlike standard market bananas." }
    ],
    peas: [
      { id: "s1", author: "Neha Patel", rating: 5, date: "Yesterday", comment: "So sweet and plump! Cooking them was a breeze and they tasted like nature's candy." },
      { id: "s2", author: "Rajan M.", rating: 5, date: "2 weeks ago", comment: "Genuinely superior quality. Clean, organic, absolute top tier crop." }
    ],
    mangoes: [
      { id: "m1", author: "Anjali Sharma", rating: 5, date: "2 days ago", comment: "Absolutely incredible flavor. These don't even compare to store-bought mangoes. The colors made my family dessert look professional!" },
      { id: "m2", author: "Rahul V.", rating: 5, date: "1 week ago", comment: "Very fresh and arrived in perfect condition. Honey-sweet taste, fiber-free texture as advertised." }
    ],
    spinach: [
      { id: "sp1", author: "Pooja Hegde", rating: 5, date: "4 days ago", comment: "Verifiably organic spinach. Huge leaves, extremely crispy, washed up beautifully for palak paneer." }
    ],
    milk: [
      { id: "mk1", author: "Surendra Pal", rating: 5, date: "Yesterday", comment: "The creaminess of this milk is unmatched. Reminds me of pure village milk directly from the cattle." }
    ],
    lentils: [
      { id: "l1", author: "Meena Joshi", rating: 5, date: "3 weeks ago", comment: "Perfect Red Lentils. Cooked very fast, great uniform size, and delicious earthy flavor." }
    ]
  });

  const activeReviews = localReviews[product.id] || [
    { id: "mock1", author: "Sonia G.", rating: 5, date: "3 days ago", comment: "Exceptionally fresh, vibrant color and wonderful premium organic taste. Will buy regularly." }
  ];

  // Reset quantity when product changes
  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
    setNewReviewName("");
    setNewReviewComment("");
    setReviewError("");
    setReviewSuccess("");
  }, [productId]);

  // Product specific facts
  const getProductSpecs = (id: string) => {
    switch(id) {
      case "potatoes":
        return {
          harvestDate: "June 09, 2026",
          bestBefore: "July 12, 2026",
          flavor: "Earthy, rich & creamy texture",
          farming: "Zero-chemical sustainable soil management",
          origin: "Punjab, India",
          storage: "Store in cool dark ventilated basket",
          weight: "1.0 kg net weight pack",
          category: "Tubers & Solanaceae",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCCIcLAxmLxDAyjBs8NGsa2qKrfsmILNxFotZVowumhkBYEa9SaNjIBY8yGtdjrs3w5ugzeBSmrm3waT0TaCts7qqTixmYX4aYMdvaNBa-o2JZbOaPv_IQUASH3r3acVxEWfIseGdcdtO4vmriVbhy7TO5VS1lGoeSU7e5T2nV_3wDesnM5Jh7NmGjYOYMeAhlph0zRoiuvRqd6uaXCODG8UXZZCT4eHENhbcSsE2Vk_xELMnDmnpPmnGT3o3UygANMbSNlhP7Q1qdi"
          ]
        };
      case "carrots":
        return {
          harvestDate: "June 10, 2026",
          bestBefore: "June 25, 2026",
          flavor: "Genuinely crisp high-sweet carrot notes",
          farming: "Drip gravity-hydrated sandy loam",
          origin: "Himachal Pradesh, India",
          storage: "Refrigerate with stems clipped short",
          weight: "1.0 kg bundle with leaves",
          category: "Apiaceae / Root crop",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDu9bLswp55CQaU-XdTtZJK8wIJoP8PSTWAMj1vjzqUZPxU0wMoPTVlpkxR0RFzplP57KgqkzbL8YyL5Z1NBBKBtC4CFMdg9ZOCimJtQb0kWB0LPyrRTFTDBBmUzSBbtq4M5gv8UeznEwqLZO4MEAnVKLjBYCGTy5rR2k-0JqdpXMARHwghQJzYFTgByrH1f5bAKc9UxQM8bwCoJr_oBoaKN-klLBeg1LEhDqdR60ZKX0JhH2wWmR8Mp-LDY9St3-lqjpF_ihS-5pZ3"
          ]
        };
      case "bananas":
        return {
          harvestDate: "June 10, 2026",
          bestBefore: "June 17, 2026",
          flavor: "Deep honeyed sweetness, creamy flesh",
          farming: "Natural organic orchard growth",
          origin: "Haryana, India",
          storage: "Hang in room temperature area",
          weight: "12 units standard bundle",
          category: "Musaceae Climatic Fruit",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA1p5pVf8vzihNFF1uPWFkJLIsSdheRtndnEEGgxh3NEdCoJLETs2tyyjXlY4NPhl63gZBaLppkobSb4yMvtZ1PPnRzb1HemJJWnhFPF3oipndkrr7OhQscnC5E1a1S4e0VTHzVI5HdpzN96kcbLh5mS6a7MD2_-kEBw_7BDpN_qcE5577CIom7tLVWWWbvRCo13hTQ9Y_03Q6nRsPFVVF_wFD1Bz9PMv6eIO6vFgKehjsVZy-TzQ03vbbE_i5EMIkw_H9utPlzRZCk"
          ]
        };
      case "peas":
        return {
          harvestDate: "June 09, 2026",
          bestBefore: "June 20, 2026",
          flavor: "Succulent, highly sugary and plump",
          farming: "Bio-diversified green clover canopy",
          origin: "Himachal Pradesh, India",
          storage: "Can store in cold shell drawers",
          weight: "1.0 kg fresh pods bag",
          category: "Legumes / Fabaceae",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBweCr-PmlIReRVuYhPmNI9XTKoUQTJysdp7KvKHROy-l1UxMGzFwYG3288uR__56lULr1NyLc8AztwBzItM3mMQiyVyuMtDanxWN0oDazrQst4_5w-r_XJQvyIbIswGRLHuLOIij4I0YhTuHa_r30aHyJ_ZTb3JHDIFDSDLkQcZ-eKwEgkoFLUbZDwna-rtLy-0jTLYKHS_8pjJ8Iu3zwFkZITxmDs4rtObud6u3PJqxfCnbNgmm30b7coK51YolX0gl41UbukN-_C"
          ]
        };
      case "mangoes":
        return {
          harvestDate: "June 10, 2026",
          bestBefore: "June 19, 2026",
          flavor: "Aromatic honey-rich Alphonso notes",
          farming: "Rain-fed sustainable hill cultivation",
          origin: "Himachal Pradesh, India",
          storage: "Keep at room temp till ready to slice",
          weight: "1.0 kg premium boxed fruits",
          category: "Anacardiaceae Stone Fruit",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDejjWql7xk0lfrIVdKAiQJfaui_9F3GCcjk1PdEga-EQAGcmX0IVPdnQflm-aI4IZBoczzanyH3D17wC-wIIoPvjTmC0TWZqF4qy5jyEDL1rQMWxkOZrmwmJ9DbFlhp-3q7KKerSWAW0j9Tak73iOXvPNKdCytTMCBKNfyJkXTSAUbXL9_MJcloscSsFjCfFoIQ1MW-ARNxFdnwJ24P3AUhMSOQNjO8PypLLe9iwnt22_MNOJhKR86J8ZQFBLae_bMQCYN1z3K-5WG",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBoC3G-ctAhfkK-le2-gDeQEbEY-0rOUrE66wgCKRRvrQQbXHFVAbJ0bGg6zF0wbUaQG4j66Ej00Ad-n8Rm1oQWcMHVU_kOt4qz8tEbHLMxyrpxDvnLaPiF37-hX3bp0XW1yaCQzlxQrNg_ZdI_RQEu2vPrD_IqWZyNpJwq7SSWUvgq4ubR17SetqjtLZ86hqUt2So5VL1w2DpnFGTmbgQbojLBnVyjax3P2U0r6W0QFVdrEthtxYYguDI9DDZV3LM9wK8_d6_i-plp"
          ]
        };
      case "spinach":
        return {
          harvestDate: "June 11, 2026",
          bestBefore: "June 16, 2026",
          flavor: "Extremely mineral-dense, slightly iron-crisp",
          farming: "Compost nourished greenhouse soil",
          origin: "Punjab, India",
          storage: "Keep wrapped in moist organic cloth",
          weight: "1 bunch of fresh farm spinach",
          category: "Amaranthaceae Greens",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Q-U-A9tJLe-BjgcRIMtmbxU2cFZ4CaUhnGkYK9uEeN24okLwHb-DmVv6tEcWce3PFWbXMyLiwJBia1bv3iH4cle6bpDr7wSOWtg3pgqwkqdJW7uGp2is3R6a5OOFEbDYZ4TJJqoeh5ls1E1AU11msrCe3ElIFbLdYK7LvibfqpYt8siiKtgcILp8_q7Vl_8I2wlh3ilPXk4rJk9S1oj8PWWH9hckAUEMa9VXAZFJw7leZ9Ig11UAd6ZloqYn3XNOEfAaeVctGDF9"
          ]
        };
      case "milk":
        return {
          harvestDate: "June 11, 2026",
          bestBefore: "June 15, 2026",
          flavor: "Verifiably fresh, whole, creamy-natural",
          farming: "Free grazing dairy cooperative feeding",
          origin: "Punjab, India",
          storage: "Strictly cold storage between 2-4 °C",
          weight: "1.0 Liter glass dairy jar",
          category: "Fresh Grass-fed Dairy",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCCpWQdq-8F9y8MgauFeH2PaoiF7PoG7MHRKxXqI2qNK9YvG9di9bIRynotR-hKNtuysz-Qr3ceHqoJktxOx8NE9ybaEEeDkC07O_rwEniXkqIGvnJ1AFOmFWG8he7Pl8ONOy-tmpOejiek5jXuyZ_QotQfQOybTnI-Y1XwbdwsaXhQnoKy5Gn2bKPwbTjXHs8rAVakBS-oc5cGO85hR_m8G2O9_rUrB_9_fQw2NDJPJMGqia7RbWiK1klMINXJn_kQBn_B4KBX83ca"
          ]
        };
      case "lentils":
        return {
          harvestDate: "May 28, 2026",
          bestBefore: "Dec 30, 2026",
          flavor: "Nourishing, earthy, high protein utility",
          farming: "Dryland crop rotating legume systems",
          origin: "Haryana, India",
          storage: "Keep in airtight dry glass jars",
          weight: "1.0 kg dry burlap seed bag",
          category: "Pulses / Lens culinaris",
          thumbnails: [
            product.imageUrl,
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCHM48Y6vrNZUcJ2z0cdcsG5aTh9U8e3P563q12TST3zHMTEDbMuPVPDvv-vOLVCFjDB9WB6vPbPUSsz63kvufPdzmvNQXoOvsv3jyrAex6-YgeE6ncLn0XMGShmCX57s_UgIFHmWHdprsDIPxmYk8BBLrdx5wjnglKjqkP7RnjX4jwA-AES7_vjpY_R7w0GljmWEvL0y912bJyAiVC9uXZK3RLmtX0Wf8o4ckGCKicDsEpgxIloaALYG-ZbKCe3nPWRZY0cV03JwF2"
          ]
        };
      default:
        return {
          harvestDate: "June 10, 2026",
          bestBefore: "June 25, 2026",
          flavor: "Fresh, pure organic and sun-ripened crop",
          farming: "Regenerative co-op growth",
          origin: "Local Cooperatives",
          storage: "Refer to basic storage instructions",
          weight: "1kg pack size",
          category: "Fresh Farm Harvest",
          thumbnails: [product.imageUrl]
        };
    }
  };

  const specs = getProductSpecs(product.id);
  const [selectedImage, setSelectedImage] = useState(specs.thumbnails[0] || product.imageUrl);

  // Update selected image when product changes
  useEffect(() => {
    setSelectedImage(specs.thumbnails[0] || product.imageUrl);
  }, [productId]);

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  const handleRatingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      setReviewError("Please provide both your name and feedback message.");
      return;
    }
    const addedReview: CustomReview = {
      id: Math.random().toString(),
      author: newReviewName,
      rating: newReviewRating,
      date: "Just Now",
      comment: newReviewComment
    };

    setLocalReviews((prev) => ({
      ...prev,
      [product.id]: [addedReview, ...(prev[product.id] || [])]
    }));

    setReviewSuccess("Your farm-fresh feedback has been recorded successfully!");
    setNewReviewName("");
    setNewReviewComment("");
    setReviewError("");

    setTimeout(() => {
      setReviewSuccess("");
    }, 4000);
  };

  // Find other products from related category
  const relatedProducts = activeProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-10 font-sans"
    >
      {/* Breadcrumb Navigation bar */}
      <nav className="flex flex-wrap items-center gap-1 text-on-surface-variant mb-8 text-xs font-semibold select-none">
        <button 
          onClick={onBackToHome}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Home
        </button>
        <span className="text-outline/40">/</span>
        <button 
          onClick={() => onBackToAllProducts(product.category)}
          className="hover:text-primary capitalize transition-colors cursor-pointer"
        >
          {product.category}
        </button>
        <span className="text-outline/40">/</span>
        <span className="text-primary font-black truncate max-w-[150px] sm:max-w-xs">{product.name}</span>
      </nav>

      {/* Main product card showcase split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Image Frames & Micro Previews */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-outline-variant bg-cream-low relative shadow-2xs">
            <motion.img 
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            
            {/* Visual labels overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none select-none">
              {product.isOrganic && (
                <span className="bg-primary text-cream-lowest text-[10px] font-extrabold uppercase px-3.5 py-1.5 rounded-full tracking-widest flex items-center gap-1.5 shadow-md">
                  <Leaf className="h-3 w-3 fill-current" /> Organic Certified
                </span>
              )}
            </div>

            <div className="absolute top-4 right-4 pointer-events-none select-none">
              {product.inStock ? (
                <span className="bg-emerald-600 text-cream-lowest text-[10px] font-black uppercase px-3 py-1 rounded-md shadow-md">
                  Direct Harvest Available
                </span>
              ) : (
                <span className="bg-cream-high text-on-surface-variant text-[10px] font-black uppercase px-3 py-1 rounded-md shadow-md">
                  Out Of Season
                </span>
              )}
            </div>
          </div>

          {/* Render Thumbnail selection bar */}
          {specs.thumbnails.length > 1 && (
            <div className="grid grid-cols-5 gap-3">
              {specs.thumbnails.map((thumb, index) => {
                const isActive = selectedImage === thumb;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(thumb)}
                    className={`aspect-square rounded-xl overflow-hidden cursor-pointer transition-all ${
                      isActive 
                        ? "ring-2 ring-primary ring-offset-2 border-transparent scale-95" 
                        : "border border-outline-variant hover:border-outline hover:scale-102"
                    }`}
                  >
                    <img src={thumb} alt="Preview thumbnail" className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Buying Controls & Specific Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#795950] block">
                {specs.category}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-primary leading-none tracking-tight">
                {product.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold pt-1">
                <span className="font-serif text-2xl font-black text-[#875d40] tracking-tight">
                  ₹{product.price}{" "}
                  <span className="text-xs text-on-surface-variant font-sans font-medium">/{product.unit}</span>
                </span>

                <div className="flex items-center text-amber-500 fill-amber-500 gap-0.5 bg-amber-500/10 px-2 py-0.5 rounded-lg select-none">
                  <Star className="h-3 w-3 fill-current" />
                  <span className="font-black text-[#5d3000]">{product.rating}</span>
                  <span className="text-[10px] text-outline ml-1 font-sans font-medium">({activeReviews.length} reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Quick shelf statistics */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-cream-lowest rounded-2xl border border-outline-variant/30 text-xs">
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-outline block">Harvest Date</span>
                <span className="font-bold text-primary">{specs.harvestDate}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-outline block">Best Before</span>
                <span className="font-bold text-primary">{specs.bestBefore}</span>
              </div>
            </div>

            {/* In-stock purchasing interface */}
            {product.inStock ? (
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4 select-none">
                  <span className="text-xs font-extrabold text-on-surface">Order Volume ({product.unit}):</span>
                  
                  <div className="flex items-center border border-outline-variant bg-cream-lowest rounded-xl overflow-hidden shadow-2xs h-10">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 hover:bg-cream-low h-full flex items-center justify-center transition-colors text-primary active:scale-90"
                      title="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="text"
                      readOnly
                      value={quantity}
                      className="w-10 text-center font-black h-full border-0 focus:ring-0 text-xs bg-transparent text-primary"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 hover:bg-cream-low h-full flex items-center justify-center transition-colors text-primary active:scale-90"
                      title="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAddToCartClick}
                    className={`flex-1 py-4.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                      justAdded
                        ? "bg-emerald-600 text-cream-lowest"
                        : "bg-primary text-cream-lowest hover:bg-primary-container active:scale-[0.98]"
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4.5 w-4.5 shrink-0 animate-bounce" />
                        Added to Basket!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4.5 w-4.5 shrink-0" />
                        Add To Basket ({quantity})
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onBuyNow(product, quantity)}
                    className="flex-1 py-4.5 bg-[#875d40] text-cream-lowest hover:bg-primary transition-all duration-200 rounded-xl font-black text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-4 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-center active:scale-95 ${
                      wishlist.some(item => item.id === product.id)
                        ? "bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100 shadow-sm"
                        : "bg-cream-lowest border-outline-variant text-[#795950] hover:bg-cream-low"
                    }`}
                    title={wishlist.some(item => item.id === product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <Heart className={`h-5 w-5 ${wishlist.some(item => item.id === product.id) ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-neutral-100 rounded-xl border border-neutral-200 text-center flex items-center justify-center gap-2 text-xs text-neutral-500 font-bold">
                <AlertCircle className="h-4.5 w-4.5 stroke-[2] shrink-0 text-neutral-400" />
                This natural harvest is temporarily sold out or out-of-season.
              </div>
            )}
          </div>

          {/* Trust sustainability tags */}
          <div className="pt-4 border-t border-outline-variant/35 grid grid-cols-2 gap-3 text-[10px] text-on-surface-variant font-bold uppercase select-none">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-emerald-100 text-primary-container">
                <PackageCheck className="h-4 w-4" />
              </span>
              <span>100% Recyclable Packaging</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-emerald-100 text-primary-container">
                <Truck className="h-4 w-4" />
              </span>
              <span>Direct Cold Freight</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Bento Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        
        {/* Left Bento: Detailed Description Tables, Culinary profile */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* About Card block */}
          <div className="bg-cream-lowest border border-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-3xs space-y-6">
            <h3 className="font-serif text-lg md:text-xl font-bold text-primary pb-3 border-b border-outline-variant/30">
              Cooperative Agricultural Insight
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs select-none">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-amber-600">🍂</span>
                  <h4 className="font-serif font-bold text-primary text-sm">Producer Flavor Profile</h4>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  {specs.flavor}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-600">🚜</span>
                  <h4 className="font-serif font-bold text-primary text-sm">Farming & Soil Treatment</h4>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  {specs.farming}
                </p>
              </div>
            </div>
          </div>

          {/* Active reviews and write comments section */}
          <div className="bg-cream-lowest border border-outline-variant/30 rounded-3xl p-6 md:p-8 shadow-3xs space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-outline-variant/30">
              <h3 className="font-serif text-lg md:text-xl font-bold text-primary">
                Customer Reviews
              </h3>
              <div className="text-xs font-semibold text-outline">
                {activeReviews.length} Verified Subscriptions
              </div>
            </div>

            {/* List reviews */}
            <div className="space-y-4">
              {activeReviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-cream-lowest rounded-2xl border border-outline-variant/20 space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-cream-high flex items-center justify-center font-bold text-primary uppercase text-xs">
                        {rev.author.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-primary">{rev.author}</span>
                      <span className="text-[10px] text-outline font-medium">{rev.date}</span>
                    </div>

                    <div className="flex text-amber-500 fill-amber-500 gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed leading-[1.6]">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>

            {/* Write a comment */}
            <div className="pt-4 border-t border-outline-variant/25 space-y-4">
              <h4 className="font-serif text-sm font-bold text-primary flex items-center gap-1.5 leading-none">
                <Sparkles className="h-4 w-4 text-amber-500" /> Write a Review
              </h4>

              <form onSubmit={handleRatingSubmit} className="space-y-4">
                {reviewError && (
                  <div className="p-3 bg-red-50 text-red-700 border border-red-100 rounded-xl text-xs font-semibold text-center">
                    {reviewError}
                  </div>
                )}
                {reviewSuccess && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold text-center">
                    {reviewSuccess}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-outline block">Your Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Dev"
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      className="w-full text-xs font-semibold bg-cream-lowest text-primary border border-outline-variant rounded-xl px-3 py-2 focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-outline block">Selected Rating</label>
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="w-full text-xs font-bold bg-cream-lowest text-primary border border-outline-variant rounded-xl px-3 py-2 cursor-pointer outline-none"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ Great (4/5)</option>
                      <option value="3">⭐⭐⭐ Good (3/5)</option>
                      <option value="2">⭐⭐ Fair (2/5)</option>
                      <option value="1">⭐ Poor (1/5)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-outline block">Feedback message</label>
                  <textarea
                    rows={3}
                    placeholder="Describe flavour, freshness and packaging logistics..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="w-full text-xs font-semibold bg-cream-lowest text-primary border border-outline-variant rounded-xl p-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-primary text-cream-lowest rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-primary-container transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="h-3.5 w-3.5" /> Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Bento: Farmer Meet, Quick specs list */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Meet farmer card */}
          <div className="bg-primary hover:bg-[#073625] text-cream-lowest border border-emerald-900/40 rounded-3xl p-6 shadow-md transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 select-none font-black font-serif text-8xl pointer-events-none">
              🌾
            </div>
            
            <h3 className="font-serif text-md md:text-lg font-bold text-emerald-100 mb-4">
              Meet the Producer
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <img 
                  src={farmer.avatarUrl} 
                  alt={farmer.name} 
                  className="w-14 h-14 rounded-full border-2 border-emerald-500/25 object-cover shadow-sm bg-primary-container"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-serif font-black text-white text-md">
                      {farmer.name}
                    </h4>
                    {farmer.isVerified && (
                      <span className="text-emerald-300" title="Cooperative Verified">
                        <ShieldCheck className="h-4.5 w-4.5 fill-current text-emerald-400 stroke-[#012d1d]" />
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-emerald-200/80 font-semibold flex items-center gap-1 mt-0.5">
                    📍 {farmer.location}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-cream-lowest/90 font-sans">
                <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-widest block font-mono">
                  Speciality: {farmer.speciality}
                </span>
                <p className="italic leading-relaxed">
                  "{farmer.bio}"
                </p>
              </div>

              <button
                onClick={() => onViewFarmerProfile(farmer)}
                className="mt-6 text-emerald-300 text-xs font-black uppercase tracking-wider hover:text-white transition-colors flex items-center gap-1 cursor-pointer duration-150"
              >
                View Farmer Profile
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </button>
            </div>
          </div>

          {/* Quick Specifications table list */}
          <div className="bg-cream-lowest border border-outline-variant/30 rounded-3xl p-6 shadow-3xs space-y-4 select-none">
            <h4 className="text-[9px] uppercase font-black text-outline tracking-wider block">
              Direct Technical Data
            </h4>
            <ul className="space-y-3.5 text-xs text-on-surface">
              <li className="flex justify-between border-b border-outline-variant/35 pb-2">
                <span className="text-on-surface-variant font-medium">Category</span>
                <span className="font-bold text-primary text-right capitalize">{product.category}</span>
              </li>
              <li className="flex justify-between border-b border-outline-variant/35 pb-2">
                <span className="text-on-surface-variant font-medium">Origin Location</span>
                <span className="font-bold text-primary text-right">{specs.origin}</span>
              </li>
              <li className="flex justify-between border-b border-outline-variant/35 pb-2">
                <span className="text-on-surface-variant font-medium">Cooperative ID</span>
                <span className="font-bold text-primary text-right font-mono uppercase">{product.farmerId}_CO</span>
              </li>
              <li className="flex justify-between border-b border-outline-variant/35 pb-2">
                <span className="text-on-surface-variant font-medium">Recom. Storage</span>
                <span className="font-bold text-primary text-right">{specs.storage}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-on-surface-variant font-medium">Packaging Unit</span>
                <span className="font-bold text-primary text-right">{specs.weight}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products Showcase carousel */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-outline-variant/40 pt-12 text-xs">
          <div className="flex justify-between items-center mb-8 pb-3">
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-primary">
                More Fresh Crops in {product.category}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Grown with integrity by the same regional co-ops
              </p>
            </div>

            <button
              onClick={() => onBackToAllProducts(product.category)}
              className="text-xs font-black text-primary hover:underline flex items-center gap-1 cursor-pointer"
            >
              See All <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const isPInStock = p.inStock;
              return (
                <div 
                  key={p.id}
                  className="bg-cream-lowest border border-outline-variant/30 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-350 relative flex flex-col group"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-cream-container relative">
                    <img 
                      src={p.imageUrl} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102 cursor-pointer"
                      onClick={() => onNavigateToProduct(p.id)}
                    />
                    {p.isOrganic && (
                      <span className="absolute top-2 left-2 bg-primary text-cream-lowest text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full select-none">
                        Organic
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                    <div className="space-y-1">
                      <h4 
                        onClick={() => onNavigateToProduct(p.id)}
                        className="font-serif font-bold text-primary text-sm hover:text-secondary hover:underline cursor-pointer line-clamp-1"
                      >
                        {p.name}
                      </h4>
                      <p className="text-[11px] text-on-surface-variant font-medium">
                        ₹{p.price}/{p.unit}
                      </p>
                    </div>

                    <button
                      onClick={() => onNavigateToProduct(p.id)}
                      className="w-full py-2 border border-outline-variant hover:border-primary text-primary hover:bg-[#1b4332] hover:text-cream-lowest rounded-lg font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      View Crop Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.section>
  );
}
