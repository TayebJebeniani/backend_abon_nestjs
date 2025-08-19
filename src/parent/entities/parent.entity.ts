import { ChildEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { typeParent } from "./typeParent.enum";
import { User } from "src/user/entities/user.entity";
import { Abonnee } from "src/abonnee/entities/abonnee.entity";
 
@ChildEntity("parent")
export class Parent extends User {

 
    @Column({type: "enum" , enum: typeParent,  nullable: true})
    typeParent? : typeParent ; 

    @OneToMany(()=> Abonnee, (abonnee)=> abonnee.parent_id, {onDelete:"CASCADE"})
    enfants:Abonnee[]
}



