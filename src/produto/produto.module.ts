import { Module } from "@nestjs/common";
import  { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "../produto/entities/produto.entity";
import { produtoController } from "./controllers/produto.controllers";
import { ProdutoService } from "./services/produto.service";
import { CategoriaModule } from "src/categoria/categoria.module";

@Module({
    imports: [TypeOrmModule.forFeature([Produto,])
    , CategoriaModule],
    providers: [ProdutoService],
    controllers: [produtoController],
    exports: [ProdutoService]
})
export class ProdutoModule {}
