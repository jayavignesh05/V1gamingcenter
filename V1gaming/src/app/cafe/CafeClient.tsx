"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Coffee,
  Pizza,
  Flame,
  Search,
  Sparkles,
  MessageCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";

interface MenuItem {
  name: string;
  category: "drinks" | "burgers" | "snacks" | "desserts";
  isVeg: boolean;
  price: number;
  description: string;
  tags: string[];
  image: string;
}

export default function CafeClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "all", name: "All Items", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { id: "drinks", name: "Beverages & Energy", icon: <Coffee className="w-4 h-4" /> },
    { id: "burgers", name: "Burgers & Sandwiches", icon: <Pizza className="w-4 h-4" /> },
    { id: "snacks", name: "Quick Bites", icon: <Flame className="w-4 h-4" /> },
    { id: "desserts", name: "Desserts & Sweets", icon: <Sparkles className="w-4 h-4" /> },
  ];

  const menuItems: MenuItem[] = [
    // Beverages
    {
      name: "Red Bull Energy",
      category: "drinks",
      isVeg: true,
      price: 110,
      description: "250ml ice-cold can to keep you focused and hydrated during intense clutch moments.",
      tags: ["Energy Boost", "Chilled"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Monster Energy",
      category: "drinks",
      isVeg: true,
      price: 110,
      description: "350ml legendary energy fuel for marathon gaming sessions and overnight raids.",
      tags: ["Max Energy", "Chilled"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Iced Caramel Macchiato",
      category: "drinks",
      isVeg: true,
      price: 120,
      description: "Freshly brewed espresso over ice, cold milk, and premium sweet caramel syrup.",
      tags: ["House Special", "Chilled"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Cold Coffee Classic",
      category: "drinks",
      isVeg: true,
      price: 95,
      description: "Rich blended double-shot espresso with creamy chilled milk and vanilla notes.",
      tags: ["Popular", "Chilled"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Premium Hot Chocolate",
      category: "drinks",
      isVeg: true,
      price: 80,
      description: "Warm, rich melted cocoa milk topped with chocolate shavings.",
      tags: ["Hot", "Sweet"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Mint Mojito",
      category: "drinks",
      isVeg: true,
      price: 90,
      description: "Refreshing zesty blend of fresh mint leaves, lime juice, brown sugar, and sparkling soda.",
      tags: ["Refreshing", "Fizzy"],
      image: "/images/cafe/iced_coffee.png",
    },
    {
      name: "Masala Chai",
      category: "drinks",
      isVeg: true,
      price: 40,
      description: "Freshly brewed traditional Indian tea infused with cardamom, ginger, and milk.",
      tags: ["Hot", "Traditional"],
      image: "/images/cafe/iced_coffee.png",
    },

    // Burgers & Sandwiches
    {
      name: "Spicy Chicken Burger",
      category: "burgers",
      isVeg: false,
      price: 149,
      description: "Juicy, crispy fried chicken breast fillet layered with spicy tandoori mayo, lettuce, and cheese.",
      tags: ["Spicy", "Mains", "Best Seller"],
      image: "/images/cafe/spicy_burger.png",
    },
    {
      name: "Classic Cheese Burger",
      category: "burgers",
      isVeg: true,
      price: 129,
      description: "Seasoned potato and herb patty with crunchy onion rings, sweet pickles, and double melted cheddar.",
      tags: ["Cheesy", "Mains"],
      image: "/images/cafe/spicy_burger.png",
    },
    {
      name: "Paneer Tikka Sandwich",
      category: "burgers",
      isVeg: true,
      price: 119,
      description: "Grilled sandwich stuffed with spicy paneer tikka, capsicum, onions, and sweet-sour mint chutney.",
      tags: ["Spicy", "Grilled"],
      image: "/images/cafe/spicy_burger.png",
    },
    {
      name: "Classic Chicken Club Sandwich",
      category: "burgers",
      isVeg: false,
      price: 159,
      description: "Triple-decker bread loaded with seasoned grilled chicken, boiled egg slices, fresh veggies, and cheese.",
      tags: ["Mains", "Heavy Meal"],
      image: "/images/cafe/spicy_burger.png",
    },
    {
      name: "Veg Club Sandwich",
      category: "burgers",
      isVeg: true,
      price: 139,
      description: "Hearty triple-decker packed with crisp cucumbers, tomatoes, bell peppers, cheese slices, and herb spread.",
      tags: ["Veggies", "Grilled"],
      image: "/images/cafe/spicy_burger.png",
    },

    // Snacks & Quick Bites
    {
      name: "Peri Peri French Fries",
      category: "snacks",
      isVeg: true,
      price: 99,
      description: "Golden crispy skin-on fries tossed in hot & spicy African peri peri seasoning, served with dip.",
      tags: ["Spicy", "Quick Snack"],
      image: "/images/cafe/peri_peri_fries.png",
    },
    {
      name: "Crispy Chicken Nuggets (8 Pcs)",
      category: "snacks",
      isVeg: false,
      price: 129,
      description: "Bite-sized breaded chicken nuggets fried golden brown and served with garlic mayonnaise.",
      tags: ["Crispy", "Shareable"],
      image: "/images/cafe/peri_peri_fries.png",
    },
    {
      name: "Cheese Garlic Bread (4 Pcs)",
      category: "snacks",
      isVeg: true,
      price: 99,
      description: "Thick-cut French bread toasted with herb garlic butter and loaded with gooey melted mozzarella.",
      tags: ["Cheesy", "Baked"],
      image: "/images/cafe/peri_peri_fries.png",
    },
    {
      name: "Veg Masala Maggi (Gaming Special)",
      category: "snacks",
      isVeg: true,
      price: 60,
      description: "The gamer's classic! Comforting instant noodles cooked with special spices and mixed vegetables.",
      tags: ["Noodles", "Hot"],
      image: "/images/cafe/peri_peri_fries.png",
    },
    {
      name: "Spicy Chicken Maggi",
      category: "snacks",
      isVeg: false,
      price: 80,
      description: "Classic masala noodles tossed with shredded spicy chicken, scrambled egg, and roasted spices.",
      tags: ["Noodles", "Spicy", "Popular"],
      image: "/images/cafe/peri_peri_fries.png",
    },

    // Desserts
    {
      name: "Sizzling Brownie with Ice Cream",
      category: "desserts",
      isVeg: true,
      price: 120,
      description: "Fudgy warm chocolate brownie served on a hot iron plate, topped with vanilla ice cream and hot fudge syrup.",
      tags: ["Indulgent", "Chocolate"],
      image: "/images/cafe/nutella_waffle.png",
    },
    {
      name: "Nutella Waffles",
      category: "desserts",
      isVeg: true,
      price: 110,
      description: "Freshly baked waffle, crispy on the outside, soft inside, generously smothered with rich Nutella.",
      tags: ["Sweet", "Popular"],
      image: "/images/cafe/nutella_waffle.png",
    },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#DC2626]/30 relative overflow-hidden">
      {/* Background Decorative Blurs */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] rounded-full bg-[#DC2626]/5 blur-[120px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute top-[35%] right-[5%] w-[450px] h-[450px] rounded-full bg-[#00D4FF]/5 blur-[150px] pointer-events-none -z-10 transform-gpu" />
      <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#FF006E]/5 blur-[130px] pointer-events-none -z-10 transform-gpu" />

      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-12 relative z-10"
      >
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse" />
          V1 Power Station
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-4 uppercase text-white tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
          FUEL YOUR{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] via-[#FF006E] to-[#00D4FF]">
            GAME
          </span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium text-base sm:text-lg">
          Fresh snacks, hot meals, and high-energy drinks delivered straight to your gaming desk. Keep playing, we will take care of the cravings!
        </p>
      </motion.div>

      {/* Desk Order Callout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-4xl mx-auto mb-10 p-6 rounded-3xl border border-[#DC2626]/20 bg-gradient-to-r from-[#DC2626]/10 to-transparent backdrop-blur-md relative z-10 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 rounded-2xl bg-[#DC2626]/20 border border-[#DC2626]/30 flex items-center justify-center text-[#DC2626] flex-shrink-0 animate-bounce">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-heading font-black text-white uppercase text-base sm:text-lg tracking-wide">
              Quick Desk Delivery
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm font-medium mt-0.5">
              Call our attendants or send a WhatsApp order. We serve it hot directly to your PC or Console station.
            </p>
          </div>
        </div>
        <a
          href="https://wa.me/919092095300?text=Hi%20V1%20Gaming,%20I'd%20like%20to%20order%20some%20food%20to%20my%20gaming%20station."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-black text-xs uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20ba5a] transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,211,102,0.3)]"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          Order via WhatsApp
        </a>
      </motion.div>

      {/* Filter and Search Bar */}
      <div className="max-w-6xl mx-auto mb-10 relative z-10 flex flex-col lg:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search items, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-sm font-medium text-white placeholder-gray-500 focus:outline-none focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626] transition-all"
          />
        </div>

        {/* Categories (Horizontal Scrollable on Mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar justify-start lg:justify-end">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[#DC2626] border-[#DC2626] text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className="flex flex-col overflow-hidden bg-gradient-to-b from-[#111111] to-[#070707] border border-white/5 hover:border-white/15 rounded-2xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(220,38,38,0.15)] group relative"
                >
                  {/* Item Image with zoom effect */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-70 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent" />
                    
                    {/* Pricing Tag Overlay */}
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-lg bg-black/85 border border-white/10 text-white font-heading font-black text-sm backdrop-blur-md shadow-md">
                      ₹{item.price}
                    </div>

                    {/* Indian Veg / Non-Veg Icon Overlay */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-black/80 px-2.5 py-1 rounded-lg border border-white/5 backdrop-blur-sm shadow-md">
                      <div
                        className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 rounded-sm ${
                          item.isVeg ? "border-green-600" : "border-red-600"
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isVeg ? "bg-green-600" : "bg-red-600"
                          }`}
                        />
                      </div>
                      <span className="text-[9px] font-black tracking-wider text-gray-300 uppercase">
                        {item.isVeg ? "Veg" : "Non-Veg"}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <h2 className="text-xl font-heading font-black text-white uppercase tracking-wide group-hover:text-[#DC2626] transition-colors duration-300">
                        {item.name}
                      </h2>
                      <p className="text-gray-400 text-xs mt-2.5 font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="border-t border-white/5 pt-4 mt-6 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-bold text-gray-400 uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border border-white/5 bg-[#111111]/40 rounded-3xl backdrop-blur-sm"
            >
              <UtensilsCrossed className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="font-heading font-black text-white uppercase text-lg">No items found</h3>
              <p className="text-gray-500 text-sm mt-1">Try resetting the filters or modifying your search query.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Disclaimer / Additional Info */}
      <div className="max-w-4xl mx-auto mt-16 text-center text-gray-500 text-xs font-semibold uppercase tracking-wider space-y-2">
        <p className="flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
          Customizable levels of spiciness available on request.
        </p>
        <p>
          Prices are inclusive of local taxes. Food preparation times average 10-15 minutes.
        </p>
      </div>
    </main>
  );
}
