import { Button } from "@/components/ui/button";
import { Palette } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

const themes = [
  // Metal & Industrial Themes
  { id: "steel", name: "Industrial Steel", desc: "Blue steel & gray", category: "metal" },
  { id: "copper", name: "Copper Metallic", desc: "Copper tones & cream", category: "metal" },
  { id: "bronze", name: "Bronze Industrial", desc: "Bronze & industrial tones", category: "metal" },
  { id: "titanium", name: "Titanium", desc: "Silver titanium & blue", category: "metal" },
  { id: "pewter", name: "Pewter Gray", desc: "Pewter & silver tones", category: "metal" },
  
  // Stone & Concrete Themes
  { id: "concrete", name: "Concrete Modern", desc: "Industrial gray & white", category: "stone" },
  { id: "granite", name: "Granite Dark", desc: "Dark granite & fog", category: "stone" },
  { id: "limestone", name: "Limestone Light", desc: "Light stone & cream", category: "stone" },
  { id: "marble", name: "Marble White", desc: "White marble & gray", category: "stone" },
  { id: "slate", name: "Slate Professional", desc: "Blue-gray & warm white", category: "stone" },
  { id: "sandstone", name: "Sandstone Natural", desc: "Natural sandstone & tan", category: "stone" },
  { id: "quartz", name: "Quartz White", desc: "White quartz & gray", category: "stone" },
  { id: "basalt", name: "Basalt Black", desc: "Deep black & charcoal", category: "stone" },
  { id: "obsidian", name: "Obsidian Black", desc: "Pure black & silver", category: "stone" },
  { id: "onyx", name: "Onyx", desc: "Deep black & white", category: "stone" },
  { id: "graphite", name: "Graphite", desc: "Dark graphite & steel", category: "stone" },
  
  // Wood & Earth Themes
  { id: "walnut", name: "Dark Walnut", desc: "Rich brown & cream", category: "wood" },
  { id: "mahogany", name: "Mahogany Luxury", desc: "Deep brown & gold", category: "wood" },
  { id: "oak", name: "Oak Warm", desc: "Warm oak & amber", category: "wood" },
  { id: "teak", name: "Teak Wood", desc: "Golden teak & brown", category: "wood" },
  { id: "redwood", name: "Redwood", desc: "Red cedar & earth", category: "wood" },
  { id: "pine", name: "Pine Green", desc: "Forest green & wood", category: "wood" },
  
  // Warm Earth Tones
  { id: "rust", name: "Construction Rust", desc: "Warm rust & sand", category: "earth" },
  { id: "terracotta", name: "Terracotta Earth", desc: "Clay red & ivory", category: "earth" },
  { id: "clay", name: "Clay Red", desc: "Terracotta & natural tones", category: "earth" },
  { id: "brick", name: "Brick Red", desc: "Red brick & mortar", category: "earth" },
  { id: "sienna", name: "Sienna Brown", desc: "Earthy sienna & tan", category: "earth" },
  { id: "sand", name: "Sand Dune", desc: "Desert sand & beige", category: "earth" },
  { id: "desert", name: "Desert Sand", desc: "Warm desert & tan", category: "earth" },
  { id: "amber", name: "Amber Glow", desc: "Golden amber & yellow", category: "earth" },
  { id: "ivory", name: "Ivory Cream", desc: "Soft ivory & warm tones", category: "earth" },
  
  // Dark & Professional
  { id: "charcoal", name: "Charcoal Premium", desc: "Deep charcoal & stone", category: "dark" },
  { id: "espresso", name: "Espresso Dark", desc: "Dark espresso & latte", category: "dark" },
  { id: "midnight", name: "Midnight Blue", desc: "Deep midnight & blue", category: "dark" },
  { id: "burgundy", name: "Burgundy", desc: "Wine burgundy & cream", category: "dark" },
  
  // Cool & Professional
  { id: "cobalt", name: "Cobalt Blue", desc: "Deep blue & steel", category: "cool" },
  { id: "cement", name: "Cement Gray", desc: "Cool cement & white", category: "cool" },
  
  // Green & Sustainable
  { id: "forest", name: "Forest Sustainable", desc: "Deep green & stone", category: "green" },
  { id: "emerald", name: "Emerald", desc: "Rich emerald & stone", category: "green" },
  { id: "moss", name: "Moss Green", desc: "Natural moss & earth", category: "green" },
];

const themeCategories = [
  { id: "metal", name: "Metal & Industrial", icon: "⚙️" },
  { id: "stone", name: "Stone & Concrete", icon: "🪨" },
  { id: "wood", name: "Wood & Timber", icon: "🪵" },
  { id: "earth", name: "Earth & Warm", icon: "🌅" },
  { id: "dark", name: "Dark & Premium", icon: "🌑" },
  { id: "cool", name: "Cool & Professional", icon: "❄️" },
  { id: "green", name: "Green & Sustainable", icon: "🌿" },
];

export const ThemeSwitcher = () => {
  const setTheme = (themeId: string) => {
    document.documentElement.setAttribute("data-theme", themeId);
    localStorage.setItem("naaya-theme", themeId);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="fixed top-4 right-4 z-50 glass-morphism hover:shadow-glow"
        >
          <Palette className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-72 glass-morphism border-glass-border"
      >
        <DropdownMenuLabel className="text-base font-semibold">
          Construction Themes
        </DropdownMenuLabel>
        <ScrollArea className="h-[500px] pr-4">
          {themeCategories.map((category) => (
            <div key={category.id} className="mb-4">
              <DropdownMenuLabel className="text-xs text-muted-foreground flex items-center gap-2 px-2 py-1">
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="my-1" />
              {themes
                .filter((theme) => theme.category === category.id)
                .map((theme) => (
                  <DropdownMenuItem
                    key={theme.id}
                    onClick={() => setTheme(theme.id)}
                    className="cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:bg-primary/10 rounded-lg my-1 px-3 py-2"
                  >
                    <div className="flex flex-col w-full">
                      <span className="font-medium text-sm">{theme.name}</span>
                      <span className="text-xs text-muted-foreground">{theme.desc}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
            </div>
          ))}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
