import { Module } from "@nestjs/common";
import { RegiaoController } from "./regiao.controller";
import { RegiaoRepository } from "./regiao.repository";

@Module({
    controllers: [RegiaoController],
    providers: [RegiaoRepository]
})

export class RegiaoModule{}