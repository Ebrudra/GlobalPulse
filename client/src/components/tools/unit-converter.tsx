import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface UnitCategory {
  name: string;
  units: { [key: string]: { name: string; factor: number } };
}

const unitCategories: { [key: string]: UnitCategory } = {
  length: {
    name: "Length",
    units: {
      meter: { name: "Meters", factor: 1 },
      kilometer: { name: "Kilometers", factor: 1000 },
      centimeter: { name: "Centimeters", factor: 0.01 },
      millimeter: { name: "Millimeters", factor: 0.001 },
      inch: { name: "Inches", factor: 0.0254 },
      foot: { name: "Feet", factor: 0.3048 },
      yard: { name: "Yards", factor: 0.9144 },
      mile: { name: "Miles", factor: 1609.34 },
    },
  },
  weight: {
    name: "Weight",
    units: {
      gram: { name: "Grams", factor: 1 },
      kilogram: { name: "Kilograms", factor: 1000 },
      pound: { name: "Pounds", factor: 453.592 },
      ounce: { name: "Ounces", factor: 28.3495 },
      ton: { name: "Tons", factor: 1000000 },
    },
  },
  temperature: {
    name: "Temperature",
    units: {
      celsius: { name: "Celsius", factor: 1 },
      fahrenheit: { name: "Fahrenheit", factor: 1 },
      kelvin: { name: "Kelvin", factor: 1 },
    },
  },
};

interface UnitConverterProps {
  embedded?: boolean;
}

export function UnitConverter({ embedded = false }: UnitConverterProps) {
  const [category, setCategory] = useState("length");
  const [fromUnit, setFromUnit] = useState("meter");
  const [toUnit, setToUnit] = useState("foot");
  const [fromValue, setFromValue] = useState("100");
  const [toValue, setToValue] = useState("328.08");

  useEffect(() => {
    convert();
  }, [category, fromUnit, toUnit, fromValue]);

  const convert = () => {
    const value = parseFloat(fromValue);
    if (isNaN(value)) {
      setToValue("");
      return;
    }

    const categoryData = unitCategories[category];
    if (!categoryData) return;

    if (category === "temperature") {
      let result = value;
      
      // Convert to Celsius first
      if (fromUnit === "fahrenheit") {
        result = (value - 32) * 5/9;
      } else if (fromUnit === "kelvin") {
        result = value - 273.15;
      }
      
      // Convert from Celsius to target
      if (toUnit === "fahrenheit") {
        result = result * 9/5 + 32;
      } else if (toUnit === "kelvin") {
        result = result + 273.15;
      }
      
      setToValue(result.toFixed(2));
    } else {
      const fromFactor = categoryData.units[fromUnit]?.factor || 1;
      const toFactor = categoryData.units[toUnit]?.factor || 1;
      const result = (value * fromFactor) / toFactor;
      setToValue(result.toFixed(6).replace(/\.?0+$/, ""));
    }
  };

  const currentUnits = unitCategories[category]?.units || {};

  const content = (
    <div className="space-y-4">
      <div>
        <Label className="text-xs font-medium text-brand-secondary mb-2 block">Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(unitCategories).map(([key, cat]) => (
              <SelectItem key={key} value={key}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-xs font-medium text-brand-secondary mb-2 block">From</Label>
          <Input
            type="number"
            placeholder="Enter value"
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            className="mb-2"
          />
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(currentUnits).map(([key, unit]) => (
                <SelectItem key={key} value={key}>
                  {unit.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label className="text-xs font-medium text-brand-secondary mb-2 block">To</Label>
          <Input
            type="text"
            value={toValue}
            readOnly
            className="mb-2 bg-gray-50"
          />
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(currentUnits).map(([key, unit]) => (
                <SelectItem key={key} value={key}>
                  {unit.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
            <i className="fas fa-exchange-alt text-white text-sm"></i>
          </div>
          <span>Unit Converter</span>
        </CardTitle>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}
