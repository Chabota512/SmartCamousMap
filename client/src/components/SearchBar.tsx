import { Search, X, Mic } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = "Search for rooms, buildings, or businesses..." }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch?.(value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch?.("");
  };

  return (
    <div className="relative w-full">
      <div className="relative flex items-center gap-2 bg-background/95 backdrop-blur-sm rounded-full border shadow-lg p-2">
        <Search className="h-5 w-5 text-muted-foreground ml-2" />
        <Input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={placeholder}
          className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
          data-testid="input-search"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="rounded-full h-8 w-8"
            data-testid="button-clear-search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-8 w-8"
          data-testid="button-voice-search"
        >
          <Mic className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
