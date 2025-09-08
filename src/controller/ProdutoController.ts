import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
    procurarPorNome(nome: string): void {
        throw new Error("Method not implemented.");
    }
    listarProdutos(): void {
        throw new Error("Method not implemented.");
    }
    atualizarProduto(produto: Produto): void {
        throw new Error("Method not implemented.");
    }
    criarProduto(produto: Produto): void {
        throw new Error("Method not implemented.");
    }
    deletarProduto(nome: string): void {
        throw new Error("Method not implemented.");
    }
    
}