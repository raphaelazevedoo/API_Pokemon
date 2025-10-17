import { Module } from "@nestjs/common";
import { PokemonController } from "./pokemon.controller";
import { PokemonRepository } from "./pokemon.repository";

@Module({
    controllers: [PokemonController],
    providers: [PokemonRepository]
})

export class PokemonModule{}