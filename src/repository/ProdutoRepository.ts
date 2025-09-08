import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    procurarPorNome(nome: string): void;
    listar(): void;
    atualizar(produto: Produto): void;
    
    criar(produto: Produto): void;
    deletar(nome: string): void;
}