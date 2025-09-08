import readlineSync = require('readline-sync');
import { ProdutoController } from './controller/ProdutoController';
import { ProdutoFisico } from './model/ProdutoFisico';
import { ProdutoDigital } from './model/ProdutoDigital';

export function main() {
    let produtos: ProdutoController = new ProdutoController();
    let nome: string;
    let opcao: number, preco: number, tipo: number, peso: number, tamanhoDoArquivo: number;
    const tiposProdutos = ['Produto Fisico', 'Produto Digital'];

    while (true) {
        console.log('******************************************');
        console.log('                                          ');
        console.log('             TERMINAL DE VENDAS           ');
        console.log('                                          ');
        console.log('******************************************');
        console.log('                                          ');
        console.log('         1 - Registrar novo produto       ');
        console.log('         2 - Listar todos os produtos     ');
        console.log('         3 - Buscar por produto           ');
        console.log('         4 - Editar produto               ');
        console.log('         5 - Apagar produto               ');
        console.log('         0 - Sair                         ');
        console.log('                                          ');
        console.log('******************************************');

        console.log('Entre com a opcao desejada: ');
        opcao = readlineSync.questionInt('');

        switch (opcao) {
            case 1:
                console.log('\nRegistrar novo produto');

                console.log('\nDigite o nome do produto: ');
                nome = readlineSync.question("");
                console.log('\nDigite o preco do produto (formato xx.xx) R$: ');
                preco = readlineSync.questionFloat("");
                console.log('\nO produto eh fisico (1) ou digital (2)? ');
                tipo = readlineSync.keyInSelect(tiposProdutos, "", { cancel: false }) + 1;

                switch (tipo) {
                    case 1:
                        console.log("\nDigite o peso do produto em kg (formato xx.xx): ");
                        peso = readlineSync.questionFloat("");
                        produtos.criar(new ProdutoFisico(produtos.gerarId(), nome, preco, tipo, peso));
                        break;
                    case 2:
                        console.log("\nDigite o tamanho do arquivo em mb (formato xx.xx): ");
                        tamanhoDoArquivo = readlineSync.questionFloat("");
                        produtos.criar(new ProdutoDigital(produtos.gerarId(), nome, preco, tipo, tamanhoDoArquivo));
                        break;
                }

                keypress();
                break;
            case 2:
                console.log('\nListar todos os produtos');

                produtos.listar();

                keypress();
                break;
            case 3:
                console.log('\nBuscar por produto');
                console.log('\nDigite o nome do produto: ')
                nome = readlineSync.question("");

                try {
                    produtos.procurarPorNome(nome);
                } catch (error: any) {
                    console.log(error.message);
                }

                keypress();
                break;
            case 4:
                console.log('\nEditar produto');

                console.log("\nDigite o nome do produto: ");
                nome = readlineSync.question("");

                let produto = produtos.buscarNoArray(nome);

                if (produto != null) {
                    console.log("\nDigite o novo nome do produto: ");
                    nome = readlineSync.question("");
                    console.log('\nDigite o novo preco do produto (formato xx.xx) R$: ');
                    preco = readlineSync.questionFloat("");
                    console.log('\nO produto eh fisico (1) ou digital (2)? ');
                    tipo = readlineSync.keyInSelect(tiposProdutos, "", { cancel: false }) + 1;

                    switch (tipo) {
                        case 1:
                            console.log("\nDigite o peso do produto em kg (formato xx.xx): ");
                            peso = readlineSync.questionFloat("");
                            produtos.atualizar(new ProdutoFisico(produtos.gerarId(), nome, preco, tipo, peso));
                            break;
                        case 2:
                            console.log("\nDigite o tamanho do arquivo em mb (formato xx.xx): ");
                            tamanhoDoArquivo = readlineSync.questionFloat("");
                            produtos.atualizar(new ProdutoDigital(produtos.gerarId(), nome, preco, tipo, tamanhoDoArquivo));
                            break;
                    }
                } else {
                    console.log(`O produto ${nome} não foi encontrado!`);
                }

                keypress();
                break;
            case 5:
                console.log('\nApagar produto');

                console.log("\nDigite o nome do produto: ");
                nome = readlineSync.question("");

                let opcao: string | boolean = false;
                opcao = readlineSync.keyInYN(`\nDeseja realmente seguir com a exclusao de ${nome} do sistema?`);

                if (opcao === true) {
                    produtos.deletar(nome);
                }
                
                keypress();
                break;
            case 0:
                console.log('\nObrigada por utilizar o terminal de vendas!')
                sobre();
                process.exit();
                break;
            default:
                console.log();
        }
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Maristela Rocha - maristela.rocha.silva@gmail.com");
    console.log("https://github.com/maristelarochas/projeto_ecommerce");
    console.log("Generation - Formacao de Pessoa Fullstack");
    console.log("*****************************************************");
}

export function keypress(): void {
    console.log('\nPressione enter para continuar ');
    readlineSync.prompt();
}

main();