import readlineSync = require('readline-sync');

export function main() {

    let opcao: number;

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
                keypress();
                break;
            case 2:
                console.log('\nListar todos os produtos');
                keypress();
                break;
            case 3:
                console.log('\nBuscar por produto');
                keypress();
                break;
            case 4:
                console.log('\nEditar produto');
                keypress();
                break;
            case 5:
                console.log('\nApagar produto');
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
    console.log('\nPressione entre para continuar ');
    readlineSync.prompt();
}

main();