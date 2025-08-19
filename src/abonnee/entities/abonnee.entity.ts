import { Abonnement } from "src/abonnement/entities/abonnement.entity";
import { Parent } from "src/parent/entities/parent.entity";
import { User } from "src/user/entities/user.entity";
import { ChildEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@ChildEntity("abonnee")
export class Abonnee  extends User{

    @Column()
    inscripNum : string;
   
    @Column()
    datenaiss : Date;
   
    @Column()
    photo : string;

    @OneToMany( () => Abonnement, (abonnement) => abonnement.abonnee_id, {cascade: true})
    abonnements : Abonnement[]

    @ManyToOne(()=> Parent, (parent)=>parent.enfants, {cascade: true})
    @JoinColumn({name : "parent_id"})
    parent_id: Parent

}
