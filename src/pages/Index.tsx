import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Building2, Palette, CheckCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle pt-16">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30 px-6 py-2">
            40 Construction Themes Available
          </Badge>
          
          <h1 className="text-4xl md:text-3xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-primary-glow bg-clip-text text-transparent">
              YurekhConstruction
            </span>
          </h1>
          
          <div className="w-24 md:w-32 h-1 bg-gradient-primary mx-auto rounded-full mb-8" />
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 px-4">
            Premium Procurement & Construction Platform with 40 Professional Themes
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">⚙️ Metal</CardTitle>
                <CardDescription>5 Industrial Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Steel, Copper, Bronze, Titanium, Pewter
                </p>
              </CardContent>
            </Card>

            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">🪨 Stone</CardTitle>
                <CardDescription>11 Concrete Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Concrete, Granite, Limestone, Marble, Slate & more
                </p>
              </CardContent>
            </Card>

            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">🪵 Wood</CardTitle>
                <CardDescription>6 Timber Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Walnut, Mahogany, Oak, Teak, Redwood, Pine
                </p>
              </CardContent>
            </Card>

            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">🌅 Earth</CardTitle>
                <CardDescription>9 Warm Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Rust, Terracotta, Clay, Brick, Desert & more
                </p>
              </CardContent>
            </Card>

            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">🌑 Dark</CardTitle>
                <CardDescription>4 Premium Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Charcoal, Espresso, Midnight, Burgundy
                </p>
              </CardContent>
            </Card>

            <Card className="glass-morphism border-glass-border hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl">🌿 Green</CardTitle>
                <CardDescription>3 Sustainable Themes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Forest, Emerald, Moss
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 space-y-8">
            <h2 className="text-3xl font-bold">Features</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              <div className="flex items-start space-x-4 p-4 glass-morphism rounded-lg">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Palette className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold mb-1">40 Unique Themes</h3>
                  <p className="text-sm text-muted-foreground">
                    Construction-inspired color palettes for every project
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 glass-morphism rounded-lg">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold mb-1">Material-Based</h3>
                  <p className="text-sm text-muted-foreground">
                    Themes inspired by real construction materials
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 glass-morphism rounded-lg">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold mb-1">Glass Morphism</h3>
                  <p className="text-sm text-muted-foreground">
                    Modern, professional design system
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 glass-morphism rounded-lg">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold mb-1">Contact Forms</h3>
                  <p className="text-sm text-muted-foreground">
                    Professional inquiry forms with validation
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-12">
              <h2 className="text-3xl font-bold">Get Started</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Click the <Palette className="inline h-5 w-5 mx-1" /> theme switcher button 
                in the top-right corner to explore all 40 construction-themed color palettes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link to="/contact">
                  <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8">
                    <Phone className="h-5 w-5 mr-2" />
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

