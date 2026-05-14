'use client';

import { useState, useMemo } from 'react';
import { SUPPORTED_DEVICES, type DeviceBrand } from '@/lib/devices';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Search, X, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CompatibilityFilterProps {
  onFilterChange: (model: string | null) => void;
  selectedModel: string | null;
  className?: string;
}

export function CompatibilityFilter({ onFilterChange, selectedModel, className }: CompatibilityFilterProps) {
  const [selectedBrand, setSelectedBrand] = useState<DeviceBrand | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const brands = Object.keys(SUPPORTED_DEVICES) as DeviceBrand[];

  const filteredModels = useMemo(() => {
    if (selectedBrand === 'all') return [];
    
    return SUPPORTED_DEVICES[selectedBrand].filter(model => 
      model.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [selectedBrand, searchQuery]);

  const handleBrandChange = (value: string) => {
    setSelectedBrand(value as DeviceBrand | 'all');
    setSearchQuery('');
  };

  const clearFilter = () => {
    onFilterChange(null);
    setSelectedBrand('all');
    setSearchQuery('');
  };

  return (
    <Card className={cn("bg-muted/30 border-none shadow-none", className)}>
      <CardContent className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Device Compatibility</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-grow">
            <Select value={selectedBrand} onValueChange={handleBrandChange}>
              <SelectTrigger className="w-full sm:w-[180px] bg-background">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Select Brand</SelectItem>
                {brands.map(brand => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedBrand !== 'all' && (
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder={`Search ${selectedBrand} models...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-background"
                />
                
                {searchQuery && filteredModels.length > 0 && (
                  <Card className="absolute top-full left-0 right-0 z-50 mt-1 max-h-[250px] overflow-y-auto shadow-xl">
                    <CardContent className="p-1">
                      {filteredModels.map(model => (
                        <button
                          key={model}
                          onClick={() => {
                            onFilterChange(model);
                            setSearchQuery('');
                          }}
                          className={cn(
                            "w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors rounded-sm flex items-center justify-between",
                            selectedModel === model && "bg-primary/5 text-primary font-semibold"
                          )}
                        >
                          {model}
                          {selectedModel === model && <Smartphone className="h-4 w-4" />}
                        </button>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>

          {selectedModel && (
            <Badge variant="default" className="h-10 px-4 flex items-center gap-2 text-sm shrink-0">
              <Smartphone className="h-4 w-4" />
              {selectedModel}
              <X className="h-4 w-4 cursor-pointer hover:text-red-200" onClick={clearFilter} />
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
