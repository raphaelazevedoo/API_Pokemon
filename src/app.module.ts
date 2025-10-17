import { Module } from '@nestjs/common';
import { PokemonModule } from './pokemon/pokemon.module';
import { RegiaoModule } from './regiao/regiao.module';

@Module({
  imports: [PokemonModule,RegiaoModule]
})
export class AppModule {}
