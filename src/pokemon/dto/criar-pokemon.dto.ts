import { isNotEmpty, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";

export class CriarPokemonDTO {
    
    @IsNotEmpty()
    @IsString()
    nome: string;
    
    @IsNotEmpty()
    @IsString()
    tipo: string;
    
    @IsNotEmpty()
    @Min(1)
    @Max(100)
    nivel: number

    @IsOptional()
    lendario: boolean
}