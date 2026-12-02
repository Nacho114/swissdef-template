import { env } from "$env/dynamic/private";
import { error, json } from "@sveltejs/kit";
import Stripe from "stripe";
import { calculateCheckoutTotals, priceWithVatInRappen } from "$lib/checkout";
import { getProductById } from "$lib/products";
import {
  deviceLanguageLabel,
  needsDeviceLanguage,
  parseCartKey,
} from "$lib/cart";
import type { RequestHandler } from "./$types";
import en from "$lib/lang/en.json";
import fr from "$lib/lang/fr.json";
import de from "$lib/lang/de.json";
import it from "$lib/lang/it.json";

const messages: Record<string, Record<string, string>> = { en, fr, de, it };

// Readable product name in the visitor's language, falling back to English
// and then to the internal ID.
function productName(lang: string | undefined, slug: string, id: string) {
  const key = `section_products_${slug}_title`;
  return messages[lang ?? "en"]?.[key] || messages.en[key] || id;
}

// Defibrillators carry the device language picked on the product page in the
// basket key ("philips_hs1:de"). It goes into the Stripe product name, the
// payment description and metadata, so it shows on the order everywhere.
const DEVICE_LANGUAGE_LABEL: Record<string, string> = {
  en: "Device language",
  de: "Gerätesprache",
  fr: "Langue de l'appareil",
  it: "Lingua del dispositivo",
};

export const POST: RequestHandler = async ({ request, url, params }) => {
  const cart: unknown = await request.json().catch(() => null);
  if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
    throw error(400, "Invalid cart");
  }

  const entries = Object.entries(cart);
  if (entries.length === 0) throw error(400, "Cart is empty");

  const items = entries.map(([key, quantity]) => {
    const { id, deviceLanguage, valid } = parseCartKey(key);
    const product = getProductById(id);
    if (
      !valid ||
      !product ||
      // Defibrillators need a known language; other products take none.
      (needsDeviceLanguage(product)
        ? !deviceLanguageLabel(deviceLanguage)
        : deviceLanguage !== undefined) ||
      typeof quantity !== "number" ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      throw error(400, "Invalid product or quantity");
    }
    return { ...product, quantity, deviceLanguage };
  });

  const { shippingWithVat, total } = calculateCheckoutTotals(items);
  if (!Number.isSafeInteger(total)) throw error(400, "Cart total is too large");

  const key = env.STRIPE_CHECKOUT_SECRET_KEY;
  if (!key) throw error(503, "Checkout is unavailable");

  const prefix = params.lang ? `/${params.lang}` : "";
  const languageLabel =
    DEVICE_LANGUAGE_LABEL[params.lang ?? "en"] ?? DEVICE_LANGUAGE_LABEL.en;
  // "Philips HS-1 – Gerätesprache: Deutsch"
  const lineName = (slug: string, id: string, deviceLanguage?: string) => {
    const name = productName(params.lang, slug, id);
    const language = deviceLanguageLabel(deviceLanguage);
    return language ? `${name} – ${languageLabel}: ${language}` : name;
  };
  const deviceLanguages = items
    .filter((item) => item.deviceLanguage)
    .map((item) => `${item.quantity}× ${item.id}: ${item.deviceLanguage}`)
    .join(", ");
  const stripe = new Stripe(key, { timeout: 10000, maxNetworkRetries: 1 });
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      adaptive_pricing: { enabled: false },
      shipping_address_collection: { allowed_countries: ["CH"] },
      // Shown in the Stripe Dashboard's payment list and on the payment.
      payment_intent_data: deviceLanguages
        ? {
            description: `Device language: ${deviceLanguages}`,
            metadata: { device_languages: deviceLanguages },
          }
        : undefined,
      line_items: items.map(
        ({ id, slug, type, price, quantity, deviceLanguage }) => ({
          quantity,
          price_data: {
            currency: "chf",
            product_data: {
              name: lineName(slug, id, deviceLanguage),
              description: type,
              // Keep the internal product ID on the order, hidden from customers.
              metadata: deviceLanguage
                ? { product_id: id, device_language: deviceLanguage }
                : ({ product_id: id } as Record<string, string>),
            },
            unit_amount: priceWithVatInRappen(price),
          },
        }),
      ),
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: "Standard delivery",
            fixed_amount: { amount: shippingWithVat, currency: "chf" },
          },
        },
      ],
      // Google Tag Manager's purchase event fires on paths starting with
      // /success and reads the CHF total from ?amount=, so keep that link
      // exactly as the old checkout sent it (amount now computed here).
      success_url: `${url.origin}/success?amount=${(total / 100).toFixed(2)}`,
      cancel_url: `${url.origin}${prefix}/failure`,
    });
    if (session.url) return json({ url: session.url });
  } catch {
    // Keep Stripe's upstream error details on the server.
    throw error(502, "Checkout could not start");
  }
  throw error(502, "Checkout could not start");
};
