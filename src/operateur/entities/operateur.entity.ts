import { Agence } from "src/agence/entities/agence.entity";
import { User } from "src/user/entities/user.entity";
import { ChildEntity, Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';

@ChildEntity("operateur")
export class Operateur extends User{

    @Column({nullable : true})
    datenaiss? : Date;

    @ManyToOne(()=> Agence, (agence)=> agence.operateurs, {onDelete: "CASCADE"})
    @JoinColumn({name: "agence_id"})
    agence_id: Agence
   
}

