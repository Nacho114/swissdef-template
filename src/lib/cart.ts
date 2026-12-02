import { ProductType, type Product } from "./products";

// Defibrillators ship with voice instructions in one language, so the buyer
// picks it on the product page. Labels are the language names in that
// language, so they read the same on every version of the site.
export const DEVICE_LANGUAGES = [
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "en", label: "English" },
] as const;

export type DeviceLanguage = (typeof DEVICE_LANGUAGES)[number]["code"];

export function needsDeviceLanguage(product: Pick<Product, "type">) {
  return product.type === ProductType.Defibrillator;
}

export function deviceLanguageLabel(code: string | undefined) {
  return DEVICE_LANGUAGES.find((language) => language.code === code)?.label;
}

// Basket keys are the product ID, plus ":<language>" for defibrillators, so
// the same model in two languages stays on two separate lines.
export function cartKey(id: string, deviceLanguage?: string) {
  return deviceLanguage ? `${id}:${deviceLanguage}` : id;
}

export function parseCartKey(key: string) {
  const [id, deviceLanguage, ...rest] = key.split(":");
  return { id, deviceLanguage, valid: rest.length === 0 };
}
