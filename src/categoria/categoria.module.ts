import { Module } from "@nestjs/common";
import  { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "./entities/categoria.entity";
import { categoriaController } from "./controllers/categoria.controller";
import { categoriaService } from "./services/categoria.service";

@Module({
    imports: [TypeOrmModule.forFeature([Categoria])],
    providers: [categoriaService],
    controllers: [categoriaController],
    exports: []
})
export class CategoriaModule {}