import { Abonnement } from "src/abonnement/entities/abonnement.entity";
import { Operateur } from "src/operateur/entities/operateur.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Agence {

    @PrimaryGeneratedColumn()
    id : number ; 

    @Column()
    code: Number

    @Column()
    name: string

    @OneToMany(()=> Abonnement, (abonnement)=> abonnement.agence_id, {cascade: true})
    abonnements: Abonnement[]

    @OneToMany(()=> Operateur, (operateur)=> operateur.agence_id, {cascade: true})
    operateurs: Operateur[]
}
