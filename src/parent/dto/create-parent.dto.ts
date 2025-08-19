import { IsEmail, IsEnum, IsString, MaxLength,  MinLength } from "class-validator";
import { typeParent } from "../entities/typeParent.enum";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export class CreateParentDto extends CreateUserDto {
    
        
    
        @IsEnum(typeParent)
        typeParent : typeParent ; 
}
