import { Produto } from "./Produto";

export class ProdutoDigital extends Produto {
    private _tamanhoDoArquivo: number;

    constructor(id: number, nome: string, preco: number, tipo: number, tamanhoDoArquivo: number) {
        super(id, nome, preco, tipo);
        this._tamanhoDoArquivo = tamanhoDoArquivo;
    }

    public get tamanhoDoArquivo() {
        return this._tamanhoDoArquivo;
    }

    public set tamanhoDoArquivo(tamanhoDoArquivo: number) {
        this._tamanhoDoArquivo = tamanhoDoArquivo;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Tamanho do arquivo: ${this._tamanhoDoArquivo} Mb`);
    }
}