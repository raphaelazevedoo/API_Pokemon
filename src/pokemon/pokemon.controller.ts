import { Body, Controller, Get, Post } from "@nestjs/common";
import { PokemonRepository } from "./pokemon.repository";

@Controller("/pokemon")
export class PokemonController {
    constructor(private pokemonRepository : PokemonRepository){}

    @Get()
    async listarPokemon(){
        return this.pokemonRepository.listar()
    }

    @Post()
    async adicionarPokemon(@Body() dadosDoPokemon){
        this.pokemonRepository.salvar(dadosDoPokemon);
        return dadosDoPokemon
    }

}