import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { CreateUserDto } from "src/user/dto/create-user.dto";
export class CreateAdminDto extends CreateUserDto{

        @IsDate()
        datenaiss : string;
    
}
