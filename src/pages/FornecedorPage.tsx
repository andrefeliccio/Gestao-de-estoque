import React, { useState } from 'react';
import { fornecedor } from '../models/fornecedor';

interface FornecedorPageProps {
    fornecedores: fornecedor[];
    setFornecedores: React.Dispatch<React.SetStateAction<fornecedor[]>>;
}

const FornecedorPage: React.FC<FornecedorPageProps> = ({ fornecedores, setFornecedores }) => {
  const [formState, setFormState] = useState<Partial<fornecedor>>({});
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.nome || !formState.contato) return;

    if (isEditing) {
      setFornecedores(
        fornecedores.map((forn) =>
          forn.id === formState.id ? { ...forn, nome: formState.nome!, contato: formState.contato! } : forn
        )
      );
    } else {
      const novoFornecedor: fornecedor = {
        id: new Date().getTime(),
        nome: formState.nome,
        contato: formState.contato,
      };
      setFornecedores([...fornecedores, novoFornecedor]);
    }
    setFormState({});
    setIsEditing(false);
  };

  const handleEdit = (fornecedor: fornecedor) => {
    setIsEditing(true);
    setFormState(fornecedor);
  };

  const handleDelete = (id: number) => {
    setFornecedores(fornecedores.filter((forn) => forn.id !== id));
  };

  return (
    <div className="page-container">
      <h1>Gestão de Fornecedores</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          name="nome"
          value={formState.nome || ''}
          onChange={handleInputChange}
          placeholder="Nome do fornecedor"
          required
        />
        <input
          type="text"
          name="contato"
          value={formState.contato || ''}
          onChange={handleInputChange}
          placeholder="Contato (email ou telefone)"
          required
        />
        <button type="submit">{isEditing ? 'Atualizar' : 'Adicionar'}</button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Contato</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {fornecedores.map((fornecedor) => (
            <tr key={fornecedor.id}>
              <td>{fornecedor.id}</td>
              <td>{fornecedor.nome}</td>
              <td>{fornecedor.contato}</td>
              <td className="actions">
                <button className="edit-btn" onClick={() => handleEdit(fornecedor)}>Editar</button>
                <button className="delete-btn" onClick={() => handleDelete(fornecedor.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FornecedorPage;