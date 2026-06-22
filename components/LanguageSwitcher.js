"use client";

import { Globe2 } from "lucide-react";
import { languages } from "@/data/site";

export default function LanguageSwitcher() {
  return (
    <div className="languageSwitcher" aria-label="Language selector">
      <Globe2 size={16} aria-hidden="true" />
      <select aria-label="Select language" defaultValue="en">
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name} - {language.status}
          </option>
        ))}
      </select>
    </div>
  );
}
