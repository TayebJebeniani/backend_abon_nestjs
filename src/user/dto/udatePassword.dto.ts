import { IsString } from "class-validator";

export class updatPasswordDto {
    @IsString()
    password: string ;

    @IsString()
    newPassword: string ;
}