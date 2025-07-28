import { categoria } from './categoria';
import { fornecedor } from './fornecedor';

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  quantidade: number;
  preco: number;
  categoriaId: number; 
  fornecedorId: number;
}