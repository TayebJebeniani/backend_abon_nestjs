import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export class CreateAbonneeDto  extends CreateUserDto{


  

    
    @IsString()
    inscripNum : string;
   
    @IsDate()
    datenaiss : Date;
   
    photo : string; 

    parent_id: any
}
