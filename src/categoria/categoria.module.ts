import { Module } from "@nestjs/common";
import  { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "./entities/categoria.entity";
import { categoriaController } from "./controllers/categoria.controller";
import { CategoriaService } from "./services/categoria.service";

@Module({
    imports: [TypeOrmModule.forFeature([Categoria])],
    providers: [CategoriaService],
    controllers: [categoriaController],
    exports: [CategoriaService]
})
export class CategoriaModule {}