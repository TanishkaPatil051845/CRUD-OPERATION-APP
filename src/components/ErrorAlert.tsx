import { Alert, Box } from "@mui/material";

export default function ErrorAlert({ message }: { message: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Alert severity="error" sx={{ fontWeight: 500, boxShadow: 1 }}>
        {message}
      </Alert>
    </Box>
  );
}
