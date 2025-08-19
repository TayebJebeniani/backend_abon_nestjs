
import { User } from "src/user/entities/user.entity";
import { ChildEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@ChildEntity()
export class Admin extends User{

    @Column()
    datenaiss : Date;
   
}

