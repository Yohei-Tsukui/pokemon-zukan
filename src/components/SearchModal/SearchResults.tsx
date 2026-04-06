"use client";

// ============================================================
// TODO: Task 2 - 検索結果の表示を実装
// ============================================================
//
// 現在の実装:
// - 検索結果の表示エリアのみ（プレースホルダー）
//
// 実装要件:
// 1. ローディング中はスピナーやスケルトンを表示
// 2. 結果がない場合は「見つかりませんでした」メッセージ
// 3. 結果がある場合はPokemonカードをグリッド表示
// 4. 各カードは詳細ページへリンク
//
// 実装ステップ:
// 1. PokemonCard コンポーネントをインポート
// 2. results 配列をマップしてカードを表示
// 3. loading 状態に応じて表示を切り替え
//
// ヒント:
// - グリッド: "grid grid-cols-2 md:grid-cols-4 gap-4"
// - 検索結果数も表示すると親切: "○件見つかりました"
//
import { PokemonCard } from "../PokemonCard";
import { PokemonCardData } from "@/lib/api/types";

interface SearchResultsProps {
  results: PokemonCardData[];
  isLoading: boolean;
  hasSearched: boolean;
  error: string | null;
  onClose: () => void;
}

export function SearchResults({
  results,
  isLoading,
  hasSearched,
  error,
  onClose,
}: SearchResultsProps) {

  console.log(error);

  if (!hasSearched) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>キーワードや地方を選択して検索してください</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-red-500 text-sm text-center">
        {error}
      </p>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-[var(--color-text-secondary)]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-transparent"></div>
        <p className="mt-3">検索中...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--color-text-secondary)]">
        {results.length}件見つかりました
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {results.map((pokemon) => (
          <div key={pokemon.id} onClick={onClose}>
            <PokemonCard pokemon={pokemon} />
          </div>
        ))}
      </div>
    </div>
  );
}
