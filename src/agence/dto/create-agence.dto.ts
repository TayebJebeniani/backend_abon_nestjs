import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateAgenceDto {

    @IsNumber()
    id : number ; 
    
    @IsString()
    @IsNotEmpty()
    code : number;
    
    @IsString()
    @IsNotEmpty()
    name : string;
       
}
