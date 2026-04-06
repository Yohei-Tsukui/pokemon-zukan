"use client";

import { useState } from "react";
import { Modal } from "@/components/ui";
import { SearchForm } from "./SearchForm";
import { SearchResults } from "./SearchResults";
import { PokemonCardData } from "@/lib/api/types";
import { error } from "console";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<PokemonCardData[]>([]);
  const [error, setError] = useState<string | null>(null);

  console.log(error);

  const handleSearch = async (results: PokemonCardData[]) => {
    setIsLoading(true);
    setHasSearched(true);
    setError(null);

    setResults(results);
    setIsLoading(false);
  };

  const handleClose = () => {
    setHasSearched(false);
    setResults([]);
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Pokemon検索">
      <div className="space-y-6">
        <SearchForm
          onSearch={handleSearch}
          onError={(message) => setError(message)}
          isLoading={isLoading}
        />

        <div className="border-t border-[var(--color-border)] pt-4">
          <SearchResults
            results={results}
            isLoading={isLoading}
            hasSearched={hasSearched}
            error={error}
            onClose={handleClose}
          />
        </div>
      </div>
    </Modal>
  );
}
