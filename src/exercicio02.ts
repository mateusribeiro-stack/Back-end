import {createInterface } from "node: readline/promises";

    async function main(): promise<void> {
        const leitor = createInterface({
            input: Process.stdin,
            output: Process.stdout
        });

        const nome: string = await leitor.question(
            "Digite seu nome: "
        );

        const idade: number = Number(
            await leitor.question("Digite sua idade: ")
        );

        console.log('olá, ${nome}! Voce tem ${idade} anos.') ;

        leitor.close();
    }

    main();



    
