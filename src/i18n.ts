"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Payment Details",
        cardNumber: "Card Number",
        expiry: "Expiry",
        cvv: "CVV",
        name: "Cardholder Name",
        total: "Total",
        payNow: "Pay Now",
      },
    },
    ur: {
      translation: {
        title: "ادائیگی کی تفصیلات",
        cardNumber: "کارڈ نمبر",
        expiry: "میعاد",
        cvv: "CVV",
        name: "کارڈ ہولڈر کا نام",
        total: "کل",
        payNow: "اب ادائیگی کریں",
        cardholderName: "کارڈ ہولڈر کا نام",
      },
    },
  },
  lng: typeof window !== "undefined" ? localStorage.getItem("i18nextLng") || "en" : "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
