import { createContext } from "react";

// Kept in its own module (no components) so React Fast Refresh keeps working
// for the provider component and so consumers can import the hook cheaply.
export const LanguageContext = createContext(null);

export const STORAGE_KEY = "currentLanguage";
export const DEFAULT_LANGUAGE = "en";
