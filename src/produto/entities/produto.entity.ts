import { IsNotEmpty } from "class-validator";
import { Categoria } from "src/categoria/entities/categoria.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'tb_produtos' })
export class Produto {
    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome!: string;

    @IsNotEmpty()
    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    preco!: number;

    @IsNotEmpty()
    @Column({ type: 'int', default: 0 })
    estoque!: number;

   
     @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: 'CASCADE'
    })
    categoria!: Categoria;

}