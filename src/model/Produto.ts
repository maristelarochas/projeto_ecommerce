export abstract class Produto {
    private _id: number;
    private _nome: string;
    private _preco: number;
    private _tipo: number;

    constructor(id: number, nome: string, preco: number, tipo: number) {
        this._id = id;
        this._nome = nome;
        this._preco = preco;
        this._tipo = tipo;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public visualizar(): void {
        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Produto Fisico";
                break;
            case 2:
                tipo = "Produto Digital";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Nome: " + this._nome);
        console.log("Preco: R$ " + this._preco);
        console.log("Tipo: " + tipo);
        
    }
}