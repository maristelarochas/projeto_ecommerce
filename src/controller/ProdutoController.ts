import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
    private listaProdutos: Array<Produto> = new Array<Produto>();
    numero: number = 0;
    nome: string = "";

    procurarPorNome(nome: string): void {
        let buscaProduto = this.buscarNoArray(nome);

        if (buscaProduto != null) {
            buscaProduto.visualizar();
        } else
            console.log(`O produto ${nome} não foi encontrado!`)
    }
    public buscarNoArray(nome: string): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.nome.toLowerCase() === nome.toLowerCase())
                return produto;
        }
        throw new Error(`Produto ${nome} não encontrado!`);
    }

    public gerarId(): number {
        return ++this.numero;
    }

    listar(): void {
        for (let produto of this.listaProdutos) {
            produto.visualizar();
        }
    }
    criar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log("\nO produto " + produto.nome + " foi criado com sucesso!");
    }
    atualizar(produto: Produto): void {
        let buscaProduto = this.buscarNoArray(produto.nome);

        if (buscaProduto != null) {
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log(`O produto ${produto.nome} foi atualizado com sucesso!`);
        } else {
            console.log(`O produto ${produto.nome} não foi encontrado!`);
        }
    }
    deletar(nome: string): void {
        let buscaProduto = this.buscarNoArray(nome);

        if (buscaProduto != null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log(`O produto ${nome} foi deletado com sucesso!`);
        } else {
            console.log(`O produto ${nome} não foi encontrado!`);
        }
    }
}