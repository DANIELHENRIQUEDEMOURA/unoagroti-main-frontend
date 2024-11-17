import React, { useEffect, useMemo, useState } from "react";
import { MaterialReactTable } from "material-react-table";
import { Box, IconButton } from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import * as S from "./styles";
import api from "../../services/axios";
import { toast } from "react-toastify";

export const Configuracoes = () => {
  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "id",
      },
      {
        accessorKey: "email",
        header: "E-mail",
      },
      {
        accessorKey: "telefone",
        header: "Telefone",
      },
      {
        accessorKey: "nome",
        header: "Nome",
      },
      {
        accessorKey: "admin",
        header: "Admin",
        accessorFn: (value) => (value.admin ? "Sim" : "Não"), // Função de renderização para formatar o valor
      },
      {
        accessorKey: "state",
        header: "State",
      },
    ],
    []
    //end
  );

  const [users, setUsers] = useState([]);
  const handleEditUser = async (table) => {
    const data = table.values;
    data.admin = data.admin === "Sim " ? true : false;
    try {
      const res = await api.post("/usuarios/update", data);
      table.exitEditingMode();
      toast.success("Usuario editado com sucesso !", {
        position: toast.POSITION.TOP_RIGHT,
      });
    } catch (error) {
      toast.error("Erro ao editar usuário!", {
        position: toast.POSITION.TOP_RIGHT,
      });
    } finally {
      console.log("finalizou");
    }

    console.log(data, "DATA");
  };
  const handleRemoveUser = async (row, table) => {
    console.log(row, "ROW");
    const data = row.original;
    data.admin = data.admin === "Sim " ? true : false;
    try {
      const res = await api.post("/usuarios/remove", { id: parseInt(data.id) });
      toast.success("Usuario deletado com sucesso !", {
        position: toast.POSITION.TOP_RIGHT,
      });
    } catch (error) {
      toast.error("Erro ao deletar usuário!", {
        position: toast.POSITION.TOP_RIGHT,
      });
      console.log(error);
    } finally {
      console.log("finalizou");
    }

    // console.log(data, "DATA");
  };
  const handleUsers = async () => {
    try {
      const res = await api.get("/usuarios");

      setUsers(res.data);
      console.log(res);
      if (res) {
        console.log(res, "RESSSS");
      }
    } catch (error) {
      console.log(error);
    } finally {
      console.log("finalizou");
    }
  };
  useEffect(() => {
    handleUsers();
  }, []);
  return (
    <S.Container>
      <S.titleContainer>
        <h1>Usuarios</h1>
      </S.titleContainer>
      <MaterialReactTable
        columns={columns}
        data={users}
        enableRowActions
        onEditingRowSave={handleEditUser}
        positionActionsColumn="last"
        renderRowActions={({ row, table }) => (
          <Box sx={{ display: "flex", flexWrap: "nowrap", gap: "8px" }}>
            <IconButton
              color="success"
              onClick={() => {
                table.setEditingRow(row);
                console.log(table.getRowModel());
                console.log(row, "row");
              }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              color="error"
              onClick={() => {
                handleRemoveUser(row, table);
                // data.splice(row.index, 1); //assuming simple data table
                // setData([...data]);
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        )}
      />
    </S.Container>
  );
};

export default Configuracoes;
