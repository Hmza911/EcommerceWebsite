import { useMemo, useState } from "react";

export default function useCheckoutForm() {
  const [form, setForm] = useState({
    email: "",
    address: "",
    phone: "",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const isValid = useMemo(() => {
    return form.email && form.address && form.phone;
  }, [form]);

  return {
    form,
    handleChange,
    isValid,
  };
}
