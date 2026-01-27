import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { addItem } from "@/redux/slice";
import { RootState } from "@/redux/store";
import { Product } from "@/app/types/product";

export default function useAddToCart() {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);

  const addToCart = (product: Product, quantity: number = 1) => {
    if (!user?.uid) return alert("Please login first");

    const item = { ...product, quantity, uid: user.uid };
    dispatch(addItem(item));
    router.push("/cart");
  };

  return addToCart;
}
