import { Produto } from "./Produto";

export class ProdutoFisico extends Produto {
    private _pesoDoProduto: number;

    constructor(id: number, nome: string, preco: number, tipo: number, pesoDoProduto: number) {
        super(id, nome, preco, tipo);
        this._pesoDoProduto = pesoDoProduto;
    }

    public get pesoDoProduto() {
        return this._pesoDoProduto;
    }

    public set pesoDoProduto(pesoDoProduto: number) {
        this._pesoDoProduto = pesoDoProduto;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Peso do produto: ${this._pesoDoProduto} kg`)
    }
}