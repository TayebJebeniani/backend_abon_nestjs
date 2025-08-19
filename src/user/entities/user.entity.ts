import { BaseEntity, BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn, TableInheritance } from "typeorm";

import * as argon2 from "argon2" ;

@Entity()
@TableInheritance({column: {type: 'varchar', name: 'role'}})
export class User extends BaseEntity{

        @PrimaryGeneratedColumn()
        id : number ; 
    
        @Column({unique: true})
        cin : string;
    
        @Column()
        prenom : string;
    
        @Column()
        nom : string;
       
        @Column()
        adresse : string;
       
        @Column()
        tel : string;
       
        @Column({unique: true})
        email : string;
    
        @Column()
        password : string;

            
        @Column()
        role : string;

        @Column({ type: 'varchar', nullable: true })
        refreshToken! : string  | null ;

        @Column({nullable: true})
        code?: string;

        @Column({default: false})
        isVerified: boolean;

        @BeforeInsert()
        @BeforeUpdate()
        async hashPassword(){
            if (this.password && !this.password.startsWith('$argon2')) {
                this.password= await argon2.hash(this.password) ;
            }
        }

}
