import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export class CreateOperateurDto extends CreateUserDto{

    @IsDate()
    datenaiss : string;

    agence_id: any
}


