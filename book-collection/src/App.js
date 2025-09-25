import React, { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "./config";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import { Container, Typography } from "@mui/material";

export default function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  };

  const addUser = async (newUser) => {
    try {
      const response = await axios.post(API_URL, newUser);
      setUsers([...users, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Erro ao remover usuário:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom align="center">
        📋 User Collection
      </Typography>
      <UserForm addUser={addUser} />
      <UserTable users={users} deleteUser={deleteUser} />
    </Container>
  );
}