export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  pattern?: RegExp;
  errorMsg?: string;
}
