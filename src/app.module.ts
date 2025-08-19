import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AbonneeModule } from './abonnee/abonnee.module';
import { ParentModule } from './parent/parent.module';
import { OperateurModule } from './operateur/operateur.module';
import { AdminModule } from './admin/admin.module';
import { UserModule } from './user/user.module';
import { MulterModule } from '@nestjs/platform-express';
import { AgenceModule } from './agence/agence.module';
import { AbonnementModule } from './abonnement/abonnement.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'tayeb',
      password: 'tayeb',
      database: 'mynestjs',
      autoLoadEntities: true,
      synchronize: true, // à mettrxe sur false en production
    }),
    AbonneeModule,
    ParentModule,
    OperateurModule,
    AdminModule,
    UserModule,
    MulterModule.register({
      dest: './uploads'
    }),
    AgenceModule,
    AbonnementModule,
    AuthModule, 
    ConfigModule.forRoot({isGlobal: true}),

    MailerModule.forRoot({
      transport:{
        host:process.env.MAIL_HOST,
        port:Number (process.env.MAIL_PORT),
        secure: false,
        auth:{
          user:process.env.MAIL_USER,
          pass:process.env.MAIL_PASS,
        },
      },
      defaults:{
        from: process.env.MAIL_FROM
      }
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
