import React, { useState } from 'react';
import { categoria } from '../models/categoria';

interface CategoriaPageProps {
  categorias: categoria[];
  setCategorias: React.Dispatch<React.SetStateAction<categoria[]>>;
}

const CategoriaPage: React.FC<CategoriaPageProps> = ({ categorias, setCategorias }) => {
  const [formState, setFormState] = useState<Partial<categoria>>({});
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.nome) return;

    if (isEditing) {
      setCategorias(
        categorias.map((cat) =>
          cat.id === formState.id ? { ...cat, nome: formState.nome! } : cat
        )
      );
    } else {
      const novaCategoria: categoria = {
        id: new Date().getTime(),
        nome: formState.nome,
      };
      setCategorias([...categorias, novaCategoria]);
    }
    setFormState({});
    setIsEditing(false);
  };

  const handleEdit = (categoria: categoria) => {
    setIsEditing(true);
    setFormState(categoria);
  };

  const handleDelete = (id: number) => {
    setCategorias(categorias.filter((cat) => cat.id !== id));
  };

  return (
    <div className="page-container">
      <h1>Gestão de Categorias</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          name="nome"
          value={formState.nome || ''}
          onChange={handleInputChange}
          placeholder="Nome da categoria"
          required
        />
        <button type="submit">{isEditing ? 'Atualizar' : 'Adicionar'}</button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((categoria) => (
            <tr key={categoria.id}>
              <td>{categoria.id}</td>
              <td>{categoria.nome}</td>
              <td className="actions">
                <button className="edit-btn" onClick={() => handleEdit(categoria)}>Editar</button>
                <button className="delete-btn" onClick={() => handleDelete(categoria.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategoriaPage;