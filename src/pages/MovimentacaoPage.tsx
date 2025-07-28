import React, { useState } from 'react';
import { movimentacao } from '../models/movimentacao';
import { Produto } from '../models/produto';

interface MovimentacaoPageProps {
  produtos: Produto[];
  setProdutos: React.Dispatch<React.SetStateAction<Produto[]>>;
  movimentacoes: movimentacao[];
  setMovimentacoes: React.Dispatch<React.SetStateAction<movimentacao[]>>;
}


const MovimentacaoPage: React.FC<MovimentacaoPageProps> = ({ produtos, setProdutos, movimentacoes, setMovimentacoes }) => {
  const [formState, setFormState] = useState<Partial<movimentacao>>({ tipo: 'Entrada', quantidade: 1 });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const parsedValue = name === 'produtoId' || name === 'quantidade' ? (parseInt(value, 10) || '') : value;
    setFormState({ ...formState, [name]: parsedValue });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.produtoId || !formState.quantidade || formState.quantidade <= 0) {
        alert("Por favor, selecione um produto e insira uma quantidade válida.");
        return;
    }
    
    const produtoSelecionado = produtos.find(p => p.id === formState.produtoId);
    if (!produtoSelecionado) return;

    if (formState.tipo === 'Saída' && produtoSelecionado.quantidade < formState.quantidade) {
        alert("Quantidade de saída excede o estoque atual!");
        return;
    }

    const novaMovimentacao: movimentacao = {
      id: new Date().getTime(),
      produtoId: formState.produtoId,
      tipo: formState.tipo!,
      quantidade: formState.quantidade,
      data: new Date().toLocaleDateString('pt-BR'),
    };
    setMovimentacoes([...movimentacoes, novaMovimentacao]);

    // Atualizar estoque do produto
    setProdutos(produtos.map(p => {
        if (p.id === formState.produtoId) {
            const novaQuantidade = formState.tipo === 'Entrada'
                ? p.quantidade + formState.quantidade!
                : p.quantidade - formState.quantidade!;
            return { ...p, quantidade: novaQuantidade };
        }
        return p;
    }));

    setFormState({ tipo: 'Entrada', quantidade: 1 });
  };
  
  const getNomeProduto = (id: number) => {
    return produtos.find(p => p.id === id)?.nome || 'Produto não encontrado';
  }

  return (
    <div className="page-container">
      <h1>Movimentação de Estoque</h1>

      <form onSubmit={handleSubmit} className="form-container grid-form">
        <select name="produtoId" value={formState.produtoId || ''} onChange={handleInputChange} required>
          <option value="">Selecione um Produto</option>
          {produtos.map(p => <option key={p.id} value={p.id}>{p.nome} (Estoque: {p.quantidade})</option>)}
        </select>
        <select name="tipo" value={formState.tipo || 'Entrada'} onChange={handleInputChange}>
          <option value="Entrada">Entrada</option>
          <option value="Saída">Saída</option>
        </select>
        <input name="quantidade" type="number" value={formState.quantidade ?? ''} onChange={handleInputChange} min="1" placeholder="Quantidade"/>
        <button type="submit">Registrar Movimentação</button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Produto</th>
            <th>Tipo</th>
            <th>Quantidade</th>
          </tr>
        </thead>
        <tbody>
          {movimentacoes.map((mov) => (
            <tr key={mov.id}>
              <td>{mov.data}</td>
              <td>{getNomeProduto(mov.produtoId)}</td>
              <td className={mov.tipo === 'Saída' ? 'tipo-saida' : 'tipo-entrada'}>{mov.tipo}</td>
              <td>{mov.quantidade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MovimentacaoPage;