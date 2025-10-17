import { Injectable } from "@nestjs/common"

@Injectable()
export class RegiaoRepository{
    private regioes: any[] = []

    async listar(){
        return this.regioes
    };

    async salvar(regiao){
        this.regioes.push(regiao)
    }
}