import { IsNotEmpty, IsNumber } from "class-validator";
import { facilite } from "../entities/facilite.enum";
export class CreateAbonnementDto {


        @IsNumber()
        @IsNotEmpty()
        facilite : facilite
    
        @IsNumber()
        @IsNotEmpty()
        prix : number
    
        @IsNumber()
        @IsNotEmpty()
        origin : number
    
        @IsNotEmpty()
        @IsNumber()
        destination : number


        
        abonnee_id : any
        agence_id : any
}
