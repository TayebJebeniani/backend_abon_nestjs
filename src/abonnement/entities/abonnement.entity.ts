import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { facilite } from "./facilite.enum";
import { Abonnee } from "src/abonnee/entities/abonnee.entity";
import { Agence } from "src/agence/entities/agence.entity";

@Entity()
export class Abonnement {


    @PrimaryGeneratedColumn()
    id : number ; 

    @Column({type: "enum" , enum: facilite,  nullable: true})
    facilite : string

    @Column()
    prix : number

    @Column()
    origin : number

    @Column()
    destination : number

    @ManyToOne( ()=> Abonnee, (abonnee)=> abonnee.abonnements, {onDelete: "CASCADE"})
    @JoinColumn({name:"abonnee_id"})
    abonnee_id: Abonnee

    @ManyToOne(()=> Agence , (agence) => agence.abonnements, {onDelete: "CASCADE"})
    @JoinColumn({name:"agence_id"})
    agence_id: Agence
}
