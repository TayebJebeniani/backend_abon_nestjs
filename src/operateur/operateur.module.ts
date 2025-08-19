import { Module } from '@nestjs/common';
import { OperateurService } from './operateur.service';
import { OperateurController } from './operateur.controller';
import { Operateur } from './entities/operateur.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Agence } from 'src/agence/entities/agence.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Operateur, Agence])],
  controllers: [OperateurController],
  providers: [OperateurService],
})
export class OperateurModule {}
