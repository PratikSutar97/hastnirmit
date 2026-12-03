import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export const DEFAULT_STORE_SETTINGS = {
  storeName: "Hastnirmit",
  tagline: "Personalized. Handmade. Heartfelt.",
  contactEmail: "adminhastnirmit@gmail.com",
  whatsappNumber: "",
  instagramHandle: "@hastnirmit",
  currencySymbol: "₹",
  shippingFee: 79,
  freeShippingAbove: 999,
  customOrdersEnabled: true,
  whatsappEnquiriesEnabled: true,
  storeNotice: "",
};

let cachedSettings = null;

export function calculateShipping(subtotal, settings = DEFAULT_STORE_SETTINGS) {
  const cleanSubtotal = Number(subtotal) || 0;
  if (cleanSubtotal <= 0) return 0;

  const fee = Math.max(0, Number(settings.shippingFee) || 0);
  const freeAbove = Math.max(0, Number(settings.freeShippingAbove) || 0);

  if (freeAbove === 0 || cleanSubtotal >= freeAbove) {
    return 0;
  }

  return fee;
}

export function useStoreSettings() {
  const [settings, setSettings] = useState(
    cachedSettings || DEFAULT_STORE_SETTINGS
  );
  const [loadingSettings, setLoadingSettings] = useState(!cachedSettings);

  useEffect(() => {
    let active = true;

    async function fetchSettings() {
      try {
        const snap = await getDoc(doc(db, "settings", "store"));
        if (snap.exists()) {
          const merged = {
            ...DEFAULT_STORE_SETTINGS,
            ...snap.data(),
          };
          cachedSettings = merged;
          if (active) setSettings(merged);
        }
      } catch (err) {
        console.error("Failed to load store settings:", err);
      } finally {
        if (active) setLoadingSettings(false);
      }
    }

    fetchSettings();

    return () => {
      active = false;
    };
  }, []);

  return { settings, loadingSettings };
}