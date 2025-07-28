import React, { useState } from 'react';
import { HashRouter as Router, Route, Routes, NavLink } from 'react-router-dom';

import CategoriaPage from './pages/CategoriaPage';
import FornecedorPage from './pages/FornecedorPage';
import ProdutoPage from './pages/ProdutoPage';
import MovimentacaoPage from './pages/MovimentacaoPage';

import { categoria } from './models/categoria';
import { fornecedor } from './models/fornecedor';
import { Produto } from './models/produto';
import { movimentacao } from './models/movimentacao';
import './App.css';

function App() {
  const [categorias, setCategorias] = useState<categoria[]>([]);
  const [fornecedores, setFornecedores] = useState<fornecedor[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [movimentacoes, setMovimentacoes] = useState<movimentacao[]>([]);
  return (
    <Router>
      <div className="app-container">
        <nav className="sidebar">
          <h2>Menu Principal</h2>
          <ul>
            <li><NavLink to="/" className={({isActive}) => isActive ? "active-link" : ""}>Produtos</NavLink></li>
            <li><NavLink to="/categorias" className={({isActive}) => isActive ? "active-link" : ""}>Categorias</NavLink></li>
            <li><NavLink to="/fornecedores" className={({isActive}) => isActive ? "active-link" : ""}>Fornecedores</NavLink></li>
            <li><NavLink to="/movimentacoes" className={({isActive}) => isActive ? "active-link" : ""}>Movimentações</NavLink></li>
          </ul>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={
                <ProdutoPage 
                    produtos={produtos} 
                    setProdutos={setProdutos} 
                    categorias={categorias} 
                    fornecedores={fornecedores} 
                />} 
            />
            <Route path="/categorias" element={
                <CategoriaPage 
                    categorias={categorias} 
                    setCategorias={setCategorias} 
                />} 
            />
            <Route path="/fornecedores" element={
                <FornecedorPage 
                    fornecedores={fornecedores} 
                    setFornecedores={setFornecedores}
                />}
            />
            <Route path="/movimentacoes" element={
                <MovimentacaoPage 
                    produtos={produtos} 
                    setProdutos={setProdutos}
                    movimentacoes={movimentacoes}
                    setMovimentacoes={setMovimentacoes}
                />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;