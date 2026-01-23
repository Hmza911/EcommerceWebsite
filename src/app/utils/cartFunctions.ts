//firebase data management for cart items

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { db, auth } from "@/app/Firebase/config";

export const addToCartFirebase = async (product: Record<string, unknown>) => {
  const user = auth.currentUser;
  if (!user) return;

  const cartRef = doc(db, "carts", user.uid);
  const cartSnap = await getDoc(cartRef);

  if (cartSnap.exists()) {
    await updateDoc(cartRef, { items: arrayUnion(product) });
  } else {
    await setDoc(cartRef, { items: [product] });
  }
};

export const removeFromCartFirebase = async (
  product: Record<string, unknown>,
) => {
  const user = auth.currentUser;
  if (!user) return;

  const cartRef = doc(db, "carts", user.uid);
  await updateDoc(cartRef, { items: arrayRemove(product) });
};

export const getCartItemsFirebase = async () => {
  const user = auth.currentUser;
  if (!user) return [];

  const cartRef = doc(db, "carts", user.uid);
  const cartSnap = await getDoc(cartRef);

  return cartSnap.exists() ? cartSnap.data().items : [];
};
