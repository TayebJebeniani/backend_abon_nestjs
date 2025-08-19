import { Module } from '@nestjs/common';
import { AbonnementService } from './abonnement.service';
import { AbonnementController } from './abonnement.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Abonnement } from './entities/abonnement.entity';
import { Abonnee } from 'src/abonnee/entities/abonnee.entity';
import { Agence } from 'src/agence/entities/agence.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Abonnement , Abonnee, Agence])],
  controllers: [AbonnementController],
  providers: [AbonnementService],
})
export class AbonnementModule {}
