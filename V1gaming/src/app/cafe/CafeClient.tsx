"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Coffee,
  Pizza,
  Flame,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface MenuItem {
  name: string;
  category: string;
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
    { id: "fries", name: "French Fries", icon: <Flame className="w-4 h-4" /> },
    { id: "nuggets", name: "Nuggets", icon: <Flame className="w-4 h-4" /> },
    { id: "momos", name: "Momos", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { id: "seafood", name: "Seafood", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { id: "sandwich", name: "Sandwich", icon: <Pizza className="w-4 h-4" /> },
    { id: "omelette", name: "Bread Omelette", icon: <Pizza className="w-4 h-4" /> },
    { id: "popcorn", name: "Pop Corn", icon: <Sparkles className="w-4 h-4" /> },
    { id: "maggi", name: "Maggi", icon: <Flame className="w-4 h-4" /> },
    { id: "beverages", name: "Beverages", icon: <Coffee className="w-4 h-4" /> },
    { id: "icecreams", name: "Ice Creams", icon: <Sparkles className="w-4 h-4" /> },
  ];

  const menuItems: MenuItem[] = [
    // French Fries
    { name: "Plain Fries", category: "fries", isVeg: true, price: 80, description: "Crispy golden plain french fries.", tags: ["Classic"], image: "/images/cafe/French-Fries/FriesPlain.webp" },
    { name: "Masala Fries", category: "fries", isVeg: true, price: 90, description: "Fries tossed in spicy Indian masala.", tags: ["Spicy"], image: "/images/cafe/French-Fries/Masalafries.webp" },
    { name: "Cheese Fries", category: "fries", isVeg: true, price: 100, description: "Loaded with melted cheese.", tags: ["Cheesy"], image: "/images/cafe/French-Fries/Cheesefries.webp" },
    { name: "Special Spicy Fries", category: "fries", isVeg: true, price: 110, description: "Extra hot and spicy signature fries.", tags: ["Extra Spicy"], image: "/images/cafe/French-Fries/FriesSpicy.webp" },

    // Nuggets
    { name: "Chicken Nuggets", category: "nuggets", isVeg: false, price: 120, description: "Classic golden fried chicken nuggets.", tags: ["Non-Veg"], image: "/images/cafe/Nuggets/Chicken-nuggets.webp" },
    { name: "Potato Nuggets", category: "nuggets", isVeg: true, price: 100, description: "Crispy potato bites.", tags: ["Veg"], image: "/images/cafe/Nuggets/Potato-nuggets.webp" },
    { name: "Pop Corn Chicken", category: "nuggets", isVeg: false, price: 130, description: "Bite-sized crunchy chicken popcorn.", tags: ["Non-Veg"], image: "/images/cafe/Nuggets/Pop-corn-chicken.webp" },
    { name: "Mini Chicken Nuggets", category: "nuggets", isVeg: false, price: 110, description: "Small, bite-sized chicken nuggets.", tags: ["Non-Veg"], image: "/images/cafe/Nuggets/Mini-chicken-nuggets.webp" },

    // Momos
    { name: "Chicken Momo", category: "momos", isVeg: false, price: 110, description: "Steamed dumplings stuffed with juicy chicken.", tags: ["Non-Veg"], image: "/images/cafe/Momos/Chicken-momo.webp" },
    { name: "Veg Momo", category: "momos", isVeg: true, price: 90, description: "Steamed dumplings with mixed vegetables.", tags: ["Veg"], image: "/images/cafe/Momos/Veg-momo.webp" },

    // Seafood
    { name: "Crab Lollipop", category: "seafood", isVeg: false, price: 150, description: "Crispy fried crab lollipops.", tags: ["Seafood"], image: "/images/cafe/Seafood/Crab-Lollipop.webp" },
    { name: "Fish Finger", category: "seafood", isVeg: false, price: 160, description: "Golden fried fish fingers with dip.", tags: ["Seafood"], image: "/images/cafe/Seafood/Fish-Finger.webp" },


    { name: "Veg Sandwich", category: "sandwich", isVeg: true, price: 80, description: "Fresh mixed vegetables. With or without toast.", tags: ["Veg"], image: "/images/cafe/Sandwich/Veg-Sandwich.webp" },
    { name: "Chicken Sandwich", category: "sandwich", isVeg: false, price: 110, description: "Grilled chicken filling. With or without toast.", tags: ["Non-Veg"], image: "/images/cafe/Sandwich/Chicken-Sandwich.webp" },
    { name: "Chilli Cheese Sandwich", category: "sandwich", isVeg: true, price: 100, description: "Spicy chilli and melted cheese.", tags: ["Spicy", "Cheesy"], image: "/images/cafe/Sandwich/Chilli-Cheese-Sandwich.webp" },
    { name: "Paneer Sandwich", category: "sandwich", isVeg: true, price: 100, description: "Spicy paneer tikka filling.", tags: ["Veg"], image: "/images/cafe/Sandwich/Paneer-Sandwich.webp" },
    { name: "Corn Sandwich", category: "sandwich", isVeg: true, price: 90, description: "Sweet corn and cheese filling.", tags: ["Veg"], image: "/images/cafe/Sandwich/Corn-Sandwich.webp" },

    // Bread Omelette
    { name: "Plain Bread Omelette", category: "omelette", isVeg: false, price: 50, description: "Classic street-style bread omelette.", tags: ["Egg"], image: "/images/cafe/Omelette/Plain-Bread-Omelette.webp" },
    { name: "Mayo Bread Omelette", category: "omelette", isVeg: false, price: 60, description: "Omelette loaded with creamy mayo.", tags: ["Egg"], image: "/images/cafe/Omelette/Mayo-Bread-Omelette.webp" },
    { name: "Cheese Bread Omelette", category: "omelette", isVeg: false, price: 70, description: "Omelette with gooey melted cheese.", tags: ["Cheesy"], image: "/images/cafe/Omelette/Cheese-Bread-Omelette.webp" },
    { name: "Chicken Bread Omelette", category: "omelette", isVeg: false, price: 90, description: "Omelette stuffed with spicy chicken.", tags: ["Non-Veg"], image: "/images/cafe/Omelette/Chicken-Bread-Omelette.webp" },
    { name: "Special Jumbo Combo", category: "omelette", isVeg: false, price: 150, description: "The ultimate hunger killer: Special Jumbo Sandwich & Omelette loaded with everything.", tags: ["Heavy Meal"], image: "/images/cafe/Omelette/Mayo-Bread-Omelette.webp" },

    // Pop Corn
    { name: "Regular Pop Corn", category: "popcorn", isVeg: true, price: 60, description: "Available in Plain, Butter, or Peri Peri.", tags: ["Snack"], image: "/images/cafe/Popcorn/Regular-popcorn.webp" },
    { name: "Large Pop Corn", category: "popcorn", isVeg: true, price: 90, description: "Available in Plain, Butter, or Peri Peri.", tags: ["Snack"], image: "/images/cafe/Popcorn/Large-popcorn.webp" },

    // Maggi
    { name: "Plain Maggi", category: "maggi", isVeg: true, price: 50, description: "Classic hot masala noodles.", tags: ["Veg"], image: "/images/cafe/maggi/masala.webp" },
    { name: "Veg Maggi", category: "maggi", isVeg: true, price: 60, description: "Noodles cooked with mixed vegetables.", tags: ["Veg"], image: "/images/cafe/maggi/Vegmaggi.webp" },
    { name: "Chicken Maggi", category: "maggi", isVeg: false, price: 80, description: "Noodles with spicy chicken chunks.", tags: ["Non-Veg"], image: "/images/cafe/maggi/Chickenmaggi.webp" },
    { name: "Loaded Maggi", category: "maggi", isVeg: true, price: 90, description: "Add-ons: Paneer, Corn, and Cheese.", tags: ["Veg"], image: "/images/cafe/maggi/maggi.webp" },

    // Beverages
    { name: "Mojito", category: "beverages", isVeg: true, price: 90, description: "Refreshing mint and lime drink.", tags: ["Cold"], image: "/images/cafe/beverages/mojito.webp" },
    { name: "Milkshake", category: "beverages", isVeg: true, price: 100, description: "Thick, creamy milkshake in various flavors.", tags: ["Cold"], image: "/images/cafe/beverages/milkshake.webp" },
    { name: "Crushers", category: "beverages", isVeg: true, price: 100, description: "Ice-blended fruity crushers.", tags: ["Cold"], image: "/images/cafe/beverages/beverages.webp" },
    { name: "Monster Energy", category: "beverages", isVeg: true, price: 110, description: "Monster energy drink can.", tags: ["Energy"], image: "/images/cafe/beverages/monster.webp" },
    { name: "Redbull", category: "beverages", isVeg: true, price: 110, description: "Redbull energy drink can.", tags: ["Energy"], image: "/images/cafe/beverages/red-bull.webp" },
    { name: "Hell Energy", category: "beverages", isVeg: true, price: 80, description: "Hell energy drink can.", tags: ["Energy"], image: "/images/cafe/beverages/hell.webp" },
    { name: "Soft Drinks", category: "beverages", isVeg: true, price: 40, description: "Choice of Pepsi, Coke, Sprite, or Fanta.", tags: ["Soda"], image: "/images/cafe/beverages/soft-drinks.webp" },
    { name: "Smoodh", category: "beverages", isVeg: true, price: 40, description: "Creamy flavored dairy beverage.", tags: ["Cold"], image: "/images/cafe/beverages/smoodh.webp" },

    // Ice Creams
    { name: "Chocolate Ice Cream", category: "icecreams", isVeg: true, price: 60, description: "Rich chocolate flavored ice cream.", tags: ["Dessert", "Cold"],image: "/images/cafe/icecreams/chocolate.webp" },
    { name: "Strawberry Ice Cream", category: "icecreams", isVeg: true, price: 60, description: "Sweet strawberry flavored ice cream.", tags: ["Dessert", "Cold"], image: "/images/cafe/icecreams/strawberry.webp" },
    { name: "Vanilla Ice Cream", category: "icecreams", isVeg: true, price: 60, description: "Classic vanilla flavored ice cream.", tags: ["Dessert", "Cold"], image: "/images/cafe/icecreams/vanilla.webp" },
    { name: "Blueberry Ice Cream", category: "icecreams", isVeg: true, price: 60, description: "Delicious blueberry flavored ice cream.", tags: ["Dessert", "Cold"], image: "/images/cafe/icecreams/blueberry.webp" },
    { name: "Butterscotch Ice Cream", category: "icecreams", isVeg: true, price: 60, description: "Crunchy butterscotch flavored ice cream.", tags: ["Dessert", "Cold"], image: "/images/cafe/icecreams/butterscotch.webp" },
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

      {/* Controls: Search and Tabs */}
      <div className="max-w-6xl mx-auto mb-10 relative z-10 flex flex-col gap-6">

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-3 pb-4 snap-x px-1 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-[#DC2626]/80 [&::-webkit-scrollbar-thumb]:rounded-full transition-all">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-bold uppercase tracking-wider text-xs transition-all flex-shrink-0 snap-center border ${isActive
                    ? "bg-[#DC2626] border-[#DC2626] text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                    : "bg-[#111111]/60 border-white/5 text-gray-400 hover:text-white hover:border-white/20 backdrop-blur-sm"
                  }`}
              >
                {category.icon}
                {category.name}
              </button>
            );
          })}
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
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-70 group-hover:opacity-90 will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent" />

                    {/* Indian Veg / Non-Veg Icon Overlay */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-black/80 px-2.5 py-1 rounded-lg border border-white/5 backdrop-blur-sm shadow-md">
                      <div
                        className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 rounded-sm ${item.isVeg ? "border-green-600" : "border-red-600"
                          }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"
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
