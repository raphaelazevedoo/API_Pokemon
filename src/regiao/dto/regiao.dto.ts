import { IsNotEmpty, MaxLength } from "class-validator";

export class RegiaoDTO{
    @IsNotEmpty({message: "O nome não pode estar vazio!"})
    nome: string;

    @IsNotEmpty({message: "Insira uma descrição!"})
    @MaxLength(1000, {message: "A descrição da região deve conter até 1000 caracteres."})
    descricao: string;

    @IsNotEmpty({message:"Insira a geração pertencente da região." })
    geracao: number | string
}