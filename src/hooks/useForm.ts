import type { FieldConfig } from "../types/user";
import { useState } from "react";

export function useForm<T extends Record<string, any>>(schema: FieldConfig[], initialData?: Partial<T>) {
  const [data, setData] = useState<T>((initialData || ({} as Partial<T>)) as T);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    schema.forEach(field => {
      const value = (data as unknown as Record<string, any>)[field.name];
      if (field.required && (value === undefined || value === null || value === "")) {
        newErrors[field.name] = "Required";
        return;
      }
      if (field.pattern && value && !field.pattern.test(String(value))) {
        newErrors[field.name] = field.errorMsg || "Invalid value";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const setField = (name: string, value: any) => {
    setData(prev => ({ ...prev, [name]: value }));
  };

  const reset = (next?: Partial<T>) => {
    setData((next || ({} as Partial<T>)) as T);
    setErrors({});
  };

  return { data, setData, errors, setErrors, validate, setField, reset };
}
