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
      <div className="relative flex items-center gap-1 bg-background/95 backdrop-blur-sm rounded-full border shadow-sm p-1">
        <Search className="h-4 w-4 text-muted-foreground ml-1.5" />
        <Input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={placeholder}
          className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm h-7"
          data-testid="input-search"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="rounded-full h-6 w-6"
            data-testid="button-clear-search"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-6 w-6"
          data-testid="button-voice-search"
        >
          <Mic className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}
