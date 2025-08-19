import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Abonnee } from 'src/abonnee/entities/abonnee.entity';
import { Parent } from 'src/parent/entities/parent.entity';
import { Operateur } from 'src/operateur/entities/operateur.entity';
import { Admin } from 'src/admin/entities/admin.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User , Abonnee , Parent, Operateur, Admin])], 
  controllers: [UserController],
  providers: [UserService],
  exports:[UserService],
})
export class UserModule {}
