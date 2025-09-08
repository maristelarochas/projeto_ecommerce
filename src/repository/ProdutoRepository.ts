import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    procurarPorNome(nome: string): void;
    listarProdutos(): void;
    atualizarProduto(produto: Produto): void;
    
    criarProduto(produto: Produto): void;
    deletarProduto(nome: string): void;
}