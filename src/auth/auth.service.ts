import { BadRequestException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthDto } from './dto/auth.dto';
import * as argon2 from 'argon2';
import { NotFoundError } from 'rxjs';
import { MailerService } from '@nestjs-modules/mailer';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';


@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private MailerService: MailerService,
    
){}

async signIn(data: AuthDto) {
  // Check if user exists
  const user = await this.userService.findByEmail(data.email);
  if (!user) throw new BadRequestException('User does not exist');
  const passwordMatches = await argon2.verify(user.password,
data.password);
  if (!passwordMatches)
    throw new BadRequestException('Password is incorrect');
  const tokens = await this.getTokens(user.id, user.email);
  await this.updateRefreshToken(user.id, tokens.refreshToken);
  return {user , tokens};
}

async logout(userId: number) {
  return this.userService.update(userId, { refreshToken: null });
}

hashData(data: string) {
  return argon2.hash(data);
}

async updateRefreshToken(userId: number, refreshToken: string) {
  const hashedRefreshToken = await this.hashData(refreshToken);
  await this.userService.update(userId,   {
    refreshToken: hashedRefreshToken,
  });
}
async getTokens(userId: number, email: string) {
  const [accessToken, refreshToken] = await Promise.all([
    this.jwtService.signAsync(
      {
        sub: userId,
        email,
      },
      {
        secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
        expiresIn: '15m',
      },
    ),
    this.jwtService.signAsync(
      {
        sub: userId,
        email,
      },
      {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
      },
    ),
  ]);

  return {
    accessToken,
    refreshToken,
  };
} 


  async refreshTokens(userId: number, refreshToken: string) {
    const user = await this.userService.findOne(userId);
    if (!user || !user.refreshToken)
      throw new ForbiddenException('Access Denied');
    const refreshTokenMatches = await argon2.verify(
      user.refreshToken,
      refreshToken,
    );
    if (!refreshTokenMatches) throw new ForbiddenException('Access Denied');
    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    return tokens;
  }

  async forgetPassword(email:string){
    try {
      const existing = await this.userService.findByEmail(email) ;
      if (!existing){
        throw new NotFoundException("user not found");
      }
      else {
        const token = await this.jwtService.sign({
          id: existing.id,
        },
        {
          secret: this.configService.get<string> ("JWT_ACCESS_SECRET"), 
          expiresIn: "10m"
        }
      ) ;
      await this.userService.updateToken(existing.id, token) ;
      const options = {
        to: existing.email,
        subject : "forget password" , 
        html : `<h1> Update u password </h1> <a href=http://0.0.0.0:3000/auth/reset/${token}>Click here</a>`
      }
      await this.MailerService.sendMail(options) ;
      return {
        success : true,
        message: "You can change password"
      } ;

      }

    } catch (error) {
      return "erreur" ;
    }
  }


  async resetPassword(token: string, password:string) {
    try {
      const verifiedTocken = await this.jwtService.verify(
        token, {
          secret: this.configService.get<string>("JWT_ACCESS_SECRET")
    }) ;
    if (!verifiedTocken){
      throw new UnauthorizedException("Invalid or expired token")  ;
    }

    const user = await this.userService.findOne(verifiedTocken.id);
    if (!user){
      throw new NotFoundException("user not found") ;
    }
    user.password = password;
    user.refreshToken = null ;
    await this.userService.saveUser(user);
    return {
      success: true,
      message: "Password Changed successfully" 
    } ;

    } catch (error) {
      throw new UnauthorizedException(`Unvalid or expired token , ${error}` ) ;
    }
  }
}
