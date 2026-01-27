import { Product } from "@/app/types/product";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store"; // correct import
import { useEffect, useState } from "react";
import axios from "@/lib/axios";

export default function useProduct(id: string | string[] | undefined) {
  // data reading from redux store
  const selectedProduct = useSelector(
    (state: RootState) => state.product.selectedProduct,
  );

  //local state function
  const [product, setProduct] = useState<Product | null>(
    selectedProduct || null,
  );
  const [loading, setLoading] = useState(!selectedProduct);

  //fetch product from api only if redux doesn't have it
  useEffect(() => {
    if (!selectedProduct) {
      const fetchProduct = async () => {
        try {
          const res = await axios.get(
            `https://api.escuelajs.co/api/v1/products/${id}`,
          );
          setProduct(res.data);
          console.log("Product fetched:", res.data);
        } catch (error) {
          console.error("Error fetching product:", error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    } else {
      setLoading(false); // data is already in Redux
    }
  }, [id, selectedProduct]);
  return {
    product,
    loading,
    
    
  };
}
