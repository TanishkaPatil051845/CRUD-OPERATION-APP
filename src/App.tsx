import { useEffect, useState } from "react";
import { Typography, Button, Box, Card, CssBaseline } from "@mui/material";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Loader from "./components/Loader";
import ErrorAlert from "./components/ErrorAlert";
import * as api from "./services/userService";
import type { User } from "./types/user";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    try {
      setLoading(true);
      setUsers(await api.getUsers());
    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUsers(); }, []);

  const handleSubmit = async (data: User) => {
    setLoading(true);
    try {
      if (editingUser) {
        await api.updateUser(editingUser.id!, data);
      } else {
        await api.createUser(data);
      }
      setEditingUser(null);
      await loadUsers();
    } catch (e) {
      setError("Failed to save user");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    setLoading(true);
    try {
      await api.deleteUser(id);
      await loadUsers();
    } catch {
      setError("Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          minHeight: "100vh",
          py: { xs: 2, sm: 4 },
          px: { xs: 1, sm: 2 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 1500, px: { xs: 1, sm: 2 } }}>
          <Box sx={{ textAlign: "center", mb: { xs: 2, sm: 3 } }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "#fff",
                mb: 2,
                fontSize: { xs: "1.75rem", sm: "2.125rem" },
                textShadow: "0 2px 10px rgba(0,0,0,0.2)"
              }}
            >
              👥 User CRUD App
            </Typography>
            <Box sx={{ display: "flex", gap: 1, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="small"
                onClick={loadUsers}
                disabled={loading}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  backgroundColor: "#fff",
                  color: "#667eea",
                  "&:hover": { backgroundColor: "#f0f0f0", transform: "translateY(-2px)", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" },
                  transition: "all 0.3s ease"
                }}
              >
                🔄 Reload Data
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => window.location.reload()}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  borderColor: "#fff",
                  color: "#fff",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", transform: "translateY(-2px)", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" },
                  transition: "all 0.3s ease"
                }}
              >
                🔁 Refresh Page
              </Button>
            </Box>
          </Box>

          {error && <ErrorAlert message={error} />}

          <Card
            sx={{
              p: { xs: 2, sm: 3 },
              mb: 3,
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              textAlign: "center",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.2)",
              backgroundColor: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(10px)"
            }}
          >
            <Typography
              variant="h6"
              sx={{
                mb: { xs: 2, sm: 3 },
                fontWeight: 700,
                color: "#667eea",
                fontSize: { xs: "1rem", sm: "1.25rem" }
              }}
            >
              {editingUser ? "✏️ Edit User" : "➕ Add New User"}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Box sx={{ width: "100%", maxWidth: 400 }}>
                <UserForm onSubmit={handleSubmit} editingUser={editingUser} loading={loading} />
              </Box>
            </Box>
          </Card>

          <Card
            sx={{
              p: { xs: 2, sm: 3 },
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.2)",
              backgroundColor: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(10px)"
            }}
          >
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                fontWeight: 700,
                color: "#667eea",
                textAlign: "center",
                fontSize: { xs: "1rem", sm: "1.25rem" }
              }}
            >
              📋 Users List
            </Typography>
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                <Loader />
              </Box>
            ) : (
              <UserList users={users} onEdit={setEditingUser} onDelete={handleDelete} />
            )}
          </Card>
        </Box>
      </Box>
    </>
  );
}
