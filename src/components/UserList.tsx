import type { User } from "../types/user";
import { Table, TableRow, TableCell, Button, TableContainer, TableHead, TableBody, Box } from "@mui/material";

interface Props {
  users: User[];
  onEdit: (u: User) => void;
  onDelete: (id: number) => void;
}

export default function UserList({ users, onEdit, onDelete }: Props) {
  return (
    <Box sx={{ overflowX: { xs: "auto", sm: "visible" } }}>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: { xs: 300, sm: 500 } }}>
          <TableHead sx={{ backgroundColor: "#f0f4ff", borderBottom: "2px solid #667eea" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: "#667eea", fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                First Name
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#667eea", fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                Last Name
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#667eea", fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                Email
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#667eea", fontSize: { xs: "0.75rem", sm: "0.875rem" }, display: { xs: "none", sm: "table-cell" } }}>
                Phone
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700, color: "#667eea", fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
                align="center"
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3, color: "#999" }}>
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              users.map(user => (
                <TableRow
                  key={user.id}
                  sx={{
                    "&:hover": { backgroundColor: "#fafafa" },
                    "&:nth-of-type(odd)": { backgroundColor: "#fbfbfb" }
                  }}
                >
                  <TableCell sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>{user.firstName}</TableCell>
                  <TableCell sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>{user.lastName}</TableCell>
                  <TableCell sx={{ wordBreak: "break-all", fontSize: { xs: "0.75rem", sm: "0.875rem" } }}>
                    {user.email}
                  </TableCell>
                  <TableCell sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" }, display: { xs: "none", sm: "table-cell" } }}>
                    {user.phone}
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: "flex", gap: 0.5, justifyContent: "center", flexWrap: "wrap" }}>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => onEdit(user)}
                        sx={{
                          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          textTransform: "none",
                          fontWeight: 600,
                          fontSize: { xs: "0.65rem", sm: "0.75rem" },
                          py: { xs: 0.4, sm: 0.6 },
                          px: { xs: 0.8, sm: 1 },
                          borderRadius: 1,
                          "&:hover": {
                            transform: "translateY(-1px)",
                            boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)"
                          },
                          transition: "all 0.2s ease"
                        }}
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => onDelete(user.id!)}
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          fontSize: { xs: "0.65rem", sm: "0.75rem" },
                          py: { xs: 0.4, sm: 0.6 },
                          px: { xs: 0.8, sm: 1 },
                          borderRadius: 1,
                          "&:hover": {
                            transform: "translateY(-1px)",
                            boxShadow: "0 4px 12px rgba(244, 67, 54, 0.4)"
                          },
                          transition: "all 0.2s ease"
                        }}
                      >
                        🗑️ Delete
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
