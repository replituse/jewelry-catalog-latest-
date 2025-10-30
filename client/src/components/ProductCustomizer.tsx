import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product } from "@shared/schema";
import { Sparkles, Gem } from "lucide-react";

interface ProductCustomizerProps {
  product: Product;
  onPriceChange: (newPrice: number) => void;
}

const goldCaratPriceModifiers: Record<string, number> = {
  "18K": 0.75,
  "22K": 0.917,
  "24K": 1.0,
};

const goldColorPriceModifiers: Record<string, number> = {
  "Yellow Gold": 1.0,
  "White Gold": 1.08,
  "Rose Gold": 1.05,
  "Green Gold": 1.12,
  "Purple Gold": 1.15,
  "Black Gold": 1.18,
};

const diamondCutPriceModifiers: Record<string, number> = {
  "Fair": 0.8,
  "Good": 0.9,
  "Very Good": 1.0,
  "Excellent": 1.15,
};

const diamondClarityPriceModifiers: Record<string, number> = {
  "SI2": 0.7,
  "SI1": 0.8,
  "VS2": 0.9,
  "VS1": 1.0,
  "VVS2": 1.2,
  "VVS1": 1.4,
  "IF": 1.6,
};

const diamondCaratPriceModifiers: Record<string, number> = {
  "0.25": 0.5,
  "0.50": 0.75,
  "0.75": 1.0,
  "1.00": 1.5,
  "1.50": 2.5,
  "2.00": 4.0,
};

const diamondColorPriceModifiers: Record<string, number> = {
  "J": 0.8,
  "I": 0.85,
  "H": 0.9,
  "G": 0.95,
  "F": 1.0,
  "E": 1.1,
  "D": 1.2,
};

export default function ProductCustomizer({ product, onPriceChange }: ProductCustomizerProps) {
  const isGoldProduct = product.productType === "gold" || 
    (!product.productType && product.purity?.includes("K"));
  const isDiamondProduct = product.productType === "diamond" || 
    (!product.productType && product.stone?.toLowerCase().includes("diamond"));

  const goldCaratOptions = product.goldVariants && product.goldVariants.length > 0
    ? Array.from(new Set(product.goldVariants.map(v => v.carat).filter(Boolean))) as string[]
    : ["18K", "22K", "24K"];
  
  const allowedGoldColors = ["Yellow Gold", "White Gold", "Rose Gold"];
  const filteredGoldColors = product.goldVariants && product.goldVariants.length > 0
    ? (Array.from(new Set(product.goldVariants.map(v => v.color).filter(Boolean))).filter(c => allowedGoldColors.includes(c as string)) as string[])
    : [];
  const goldColorOptions = filteredGoldColors.length > 0 ? filteredGoldColors : allowedGoldColors;

  const diamondCutOptions = product.diamondVariants && product.diamondVariants.length > 0
    ? Array.from(new Set(product.diamondVariants.map(v => v.cut).filter(Boolean))) as string[]
    : ["Fair", "Good", "Very Good", "Excellent"];
  
  const diamondClarityOptions = product.diamondVariants && product.diamondVariants.length > 0
    ? Array.from(new Set(product.diamondVariants.map(v => v.clarity).filter(Boolean))) as string[]
    : ["SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF"];
  
  const diamondCaratOptions = product.diamondVariants && product.diamondVariants.length > 0
    ? Array.from(new Set(product.diamondVariants.map(v => v.carat).filter(Boolean))) as string[]
    : ["0.25", "0.50", "0.75", "1.00", "1.50", "2.00"];
  
  const diamondColorOptions = product.diamondVariants && product.diamondVariants.length > 0
    ? Array.from(new Set(product.diamondVariants.map(v => v.color).filter(Boolean))) as string[]
    : ["D", "E", "F", "G", "H", "I", "J"];

  const [goldCarat, setGoldCarat] = useState<string>(
    product.purity || goldCaratOptions[0] || "22K"
  );
  const [goldColor, setGoldColor] = useState<string>(
    goldColorOptions[0] || "Yellow Gold"
  );
  
  const [diamondCut, setDiamondCut] = useState<string>(
    diamondCutOptions[0] || "Very Good"
  );
  const [diamondClarity, setDiamondClarity] = useState<string>(
    diamondClarityOptions[0] || "VS1"
  );
  const [diamondCarat, setDiamondCarat] = useState<string>(
    diamondCaratOptions[0] || "0.75"
  );
  const [diamondColor, setDiamondColor] = useState<string>(
    diamondColorOptions[0] || "F"
  );

  useEffect(() => {
    setGoldCarat(product.purity || goldCaratOptions[0] || "22K");
    setGoldColor(goldColorOptions[0] || "Yellow Gold");
    setDiamondCut(diamondCutOptions[0] || "Very Good");
    setDiamondClarity(diamondClarityOptions[0] || "VS1");
    setDiamondCarat(diamondCaratOptions[0] || "0.75");
    setDiamondColor(diamondColorOptions[0] || "F");
  }, [product._id]);

  useEffect(() => {
    calculateAndUpdatePrice();
  }, [goldCarat, goldColor, diamondCut, diamondClarity, diamondCarat, diamondColor, product._id]);

  const calculateAndUpdatePrice = () => {
    let priceMultiplier = 1;

    if (isGoldProduct) {
      if (product.goldVariants && product.goldVariants.length > 0) {
        const variant = product.goldVariants.find(
          v => v.carat === goldCarat && v.color === goldColor
        );
        priceMultiplier = variant?.priceMultiplier || 1;
      } else {
        const caratModifier = goldCaratPriceModifiers[goldCarat] || 1;
        const colorModifier = goldColorPriceModifiers[goldColor] || 1;
        priceMultiplier = caratModifier * colorModifier;
      }
      priceMultiplier = Math.max(0.5, Math.min(1.5, priceMultiplier));
    } else if (isDiamondProduct) {
      if (product.diamondVariants && product.diamondVariants.length > 0) {
        const variant = product.diamondVariants.find(
          v => v.cut === diamondCut && v.clarity === diamondClarity && 
               v.carat === diamondCarat && v.color === diamondColor
        );
        priceMultiplier = variant?.priceMultiplier || 1;
      } else {
        const cutModifier = diamondCutPriceModifiers[diamondCut] || 1;
        const clarityModifier = diamondClarityPriceModifiers[diamondClarity] || 1;
        const caratModifier = diamondCaratPriceModifiers[diamondCarat] || 1;
        const colorModifier = diamondColorPriceModifiers[diamondColor] || 1;
        
        const baseModifier = Math.sqrt(cutModifier * clarityModifier * colorModifier);
        priceMultiplier = baseModifier * caratModifier;
      }
      priceMultiplier = Math.max(0.5, Math.min(5.0, priceMultiplier));
    }

    const newPrice = Math.round(product.price * priceMultiplier);
    onPriceChange(newPrice);
  };

  if (!isGoldProduct && !isDiamondProduct) {
    return null;
  }

  return (
    <Card className="mt-3 border border-primary/30 shadow-lg bg-gradient-to-br from-white via-amber-50/30 to-yellow-50/20 dark:from-gray-900 dark:via-gray-800/50 dark:to-gray-900" data-testid="product-customizer">
      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-3">
          {/* {isGoldProduct ? (
            <Sparkles className="h-4 w-4 text-primary" />
          ) : (
            <Gem className="h-4 w-4 text-primary" />
          )} */}
          <h3 className="text-base font-bold bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
            Choose Your Style
          </h3>
        </div>

        {isGoldProduct && (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-gold-carat">
                Select Carat (Purity)
              </Label>
              <RadioGroup value={goldCarat} onValueChange={setGoldCarat} data-testid="radio-group-carat">
                <div className="grid grid-cols-3 gap-2">
                  {goldCaratOptions.map((carat) => (
                    <label
                      key={carat}
                      className={`relative flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all hover:scale-105 ${
                        goldCarat === carat
                          ? "border-primary bg-primary/10 shadow-lg ring-2 ring-primary/30"
                          : "border-border hover:border-primary/50 hover:shadow-md"
                      }`}
                      data-testid={`option-carat-${carat}`}
                    >
                      <RadioGroupItem value={carat} className="sr-only" />
                      <div className="text-center">
                        <div className="font-bold text-base">{carat}</div>
                        <div className="text-xs text-muted-foreground">
                          {carat === "18K" && "75% Pure"}
                          {carat === "22K" && "91.7% Pure"}
                          {carat === "24K" && "99.9% Pure"}
                        </div>
                      </div>
                      {goldCarat === carat && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-md">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-gold-color">
                Select Gold Color
              </Label>
              <RadioGroup value={goldColor} onValueChange={setGoldColor} data-testid="radio-group-color">
                <div className="flex flex-wrap gap-3 justify-start">
                  {goldColorOptions.map((color) => {
                    const colorMap: Record<string, { bg: string; border: string; shadow: string }> = {
                      "Yellow Gold": { bg: "bg-gradient-to-br from-yellow-300 to-yellow-500", border: "border-yellow-600", shadow: "shadow-yellow-500/50" },
                      "White Gold": { bg: "bg-gradient-to-br from-gray-100 to-gray-300", border: "border-gray-400", shadow: "shadow-gray-300/50" },
                      "Rose Gold": { bg: "bg-gradient-to-br from-rose-300 to-pink-400", border: "border-rose-500", shadow: "shadow-rose-400/50" }
                    };
                    const colorStyle = colorMap[color];
                    
                    return (
                      <label
                        key={color}
                        className="relative flex flex-col items-center gap-1 cursor-pointer group"
                        data-testid={`option-color-${color.replace(" ", "-")}`}
                      >
                        <RadioGroupItem value={color} className="sr-only" />
                        <div
                          className={`w-12 h-12 rounded-full border-3 transition-all duration-300 ${colorStyle.bg} ${
                            goldColor === color
                              ? `${colorStyle.border} border-4 shadow-lg ${colorStyle.shadow} scale-110`
                              : "border-2 border-gray-300 hover:scale-110 hover:shadow-md group-hover:border-gray-400"
                          }`}
                        >
                          {goldColor === color && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow-md">
                                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                        <span className={`text-xs font-medium text-center transition-colors ${
                          goldColor === color ? "text-primary" : "text-muted-foreground"
                        }`}>
                          {color}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </RadioGroup>
            </div>
          </div>
        )}

        {isDiamondProduct && (
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-diamond-cut">
                Diamond Cut
              </Label>
              <Select value={diamondCut} onValueChange={setDiamondCut}>
                <SelectTrigger className="w-full" data-testid="select-diamond-cut">
                  <SelectValue placeholder="Select cut quality" />
                </SelectTrigger>
                <SelectContent>
                  {diamondCutOptions.map((cut) => (
                    <SelectItem key={cut} value={cut} data-testid={`option-diamond-cut-${cut.replace(" ", "-")}`}>
                      {cut}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-diamond-clarity">
                Diamond Clarity
              </Label>
              <Select value={diamondClarity} onValueChange={setDiamondClarity}>
                <SelectTrigger className="w-full" data-testid="select-diamond-clarity">
                  <SelectValue placeholder="Select clarity grade" />
                </SelectTrigger>
                <SelectContent>
                  {diamondClarityOptions.map((clarity) => (
                    <SelectItem key={clarity} value={clarity} data-testid={`option-diamond-clarity-${clarity}`}>
                      {clarity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-diamond-carat">
                Diamond Carat Weight
              </Label>
              <Select value={diamondCarat} onValueChange={setDiamondCarat}>
                <SelectTrigger className="w-full" data-testid="select-diamond-carat">
                  <SelectValue placeholder="Select carat weight" />
                </SelectTrigger>
                <SelectContent>
                  {diamondCaratOptions.map((carat) => (
                    <SelectItem key={carat} value={carat} data-testid={`option-diamond-carat-${carat}`}>
                      {carat} ct
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs font-semibold mb-1.5 block" data-testid="label-diamond-color">
                Diamond Color Grade
              </Label>
              <Select value={diamondColor} onValueChange={setDiamondColor}>
                <SelectTrigger className="w-full" data-testid="select-diamond-color">
                  <SelectValue placeholder="Select color grade" />
                </SelectTrigger>
                <SelectContent>
                  {diamondColorOptions.map((color) => (
                    <SelectItem key={color} value={color} data-testid={`option-diamond-color-${color}`}>
                      {color}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* <div className="mt-3 p-2 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 rounded-lg border border-primary/30">
          <p className="text-xs text-muted-foreground text-center font-medium">
            ✨ Cost changes as you customize
          </p>
        </div> */}
      </CardContent>
    </Card>
  );
}
