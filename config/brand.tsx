import React from 'react';
import { tr } from './lang';

// Browsers' translators turn product names into ordinary words (Chrome renders the tier "Based" as
// "Baseado", slang for a joint in Portuguese, and "Blissed" as "Em êxtase"). Wrapping the names in
// translate="no" tells the translator to leave them alone, also inside a sentence.
const BRAND = /(\bBlissed\b|\bBased\b|PurposeBased|HumanBased)/;

export function brand(text: string): React.ReactNode {
  if (!BRAND.test(text)) return text;
  const parts = text.split(BRAND);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} translate="no" className="notranslate">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

// Translated text with the product names protected.
export const trx = (text: string): React.ReactNode => brand(tr(text));

// Same for a value that may already be a React node.
export const brandNode = (v: React.ReactNode): React.ReactNode => (typeof v === 'string' ? brand(v) : v);
