import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {

    @IsNumber()
    id : number ; 

    @IsString()
    @MaxLength(8)
    @MinLength(8)
    @IsNotEmpty()
    cin : string;

    @IsString()
    @IsNotEmpty()
    prenom : string;

    @IsNotEmpty()
    @IsString()
    nom : string;
   
    @IsString()
    adresse : string;
    
    @IsString()
    tel : string;
   
    @IsEmail()
    email : string;
       
    @IsString()
    @IsNotEmpty()
    password : string;
    
    @IsString()
    @IsNotEmpty()
    role : string;

    refreshToken! : string | null;
}
