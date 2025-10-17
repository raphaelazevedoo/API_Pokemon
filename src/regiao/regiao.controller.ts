import { Body, Controller, Get, Post } from "@nestjs/common";
import { RegiaoRepository } from "./regiao.repository";
import { RegiaoDTO } from "./dto/regiao.dto";

@Controller("/regiao")
export class RegiaoController{
    constructor(private regiaoRepository : RegiaoRepository){}
    
    @Get()
    async listarRegiao(){
        return this.regiaoRepository.listar()
    }

    @Post()
    async adicionarRegiao(@Body() dadosDaRegiao: RegiaoDTO){
        this.regiaoRepository.salvar(dadosDaRegiao)
        return dadosDaRegiao
    }
}