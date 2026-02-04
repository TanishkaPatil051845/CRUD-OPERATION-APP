import { TextField, Button, Grid, Box } from "@mui/material";
import { userSchema } from "../config/userSchema";
import type { User } from "../types/user";
import { useEffect } from "react";
import { useForm } from "../hooks/useForm";

interface Props {
  onSubmit: (data: User) => void;
  editingUser?: User | null;
  loading: boolean;
}

export default function UserForm({ onSubmit, editingUser, loading }: Props) {
  const { data: formData, setData, errors, setField, validate } = useForm<User>(userSchema);

  useEffect(() => {
    if (editingUser) setData(editingUser);
  }, [editingUser, setData]);

  const handleSubmit = () => {
    if (validate()) onSubmit(formData);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Grid container spacing={{ xs: 1.5, sm: 3 }} sx={{ maxWidth: { xs: "100%", sm: 400 } }}>
        {userSchema.map(field => (
          <Grid sx={{ xs: 12, sm: field.name === 'firstName' || field.name === 'lastName' ? 6 : 12 }} key={field.name}>
            <TextField
              fullWidth
              label={field.label}
              type={field.type}
              value={(formData as unknown as Record<string, any>)[field.name] ?? ""}
              error={!!errors[field.name]}
              helperText={errors[field.name]}
              onChange={e => setField(field.name, e.target.value)}
              variant="outlined"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": { borderColor: "#667eea" },
                  "&.Mui-focused fieldset": { borderColor: "#667eea" },
                  backgroundColor: "#f8f9ff"
                },
                "& .MuiInputBase-input": {
                  fontSize: { xs: "0.875rem", sm: "1rem" }
                },
                "& .MuiFormLabel-root": {
                  color: "#667eea"
                }
              }}
            />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: { xs: 2, sm: 3 } }}>
        <Button
          variant="contained"
          disabled={loading}
          onClick={handleSubmit}
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            textTransform: "none",
            fontWeight: 700,
            py: { xs: 0.8, sm: 1.2 },
            px: { xs: 2, sm: 3 },
            fontSize: { xs: "0.875rem", sm: "1rem" },
            borderRadius: 1.5,
            boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)"
            },
            transition: "all 0.3s ease"
          }}
        >
          {editingUser ? "✏️ Update User" : "➕ Add User"}
        </Button>
      </Box>
    </Box>
  );
}