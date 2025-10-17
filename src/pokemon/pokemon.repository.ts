import { Injectable } from "@nestjs/common";

@Injectable()
export class PokemonRepository {
    private listaPokemon: any[] = [];

    async listar() {
        return this.listaPokemon
    };

    async salvar(pokemon){
        this.listaPokemon.push(pokemon)
    };
}