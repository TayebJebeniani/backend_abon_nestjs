import { Module } from '@nestjs/common';
import { AbonneeService } from './abonnee.service';
import { AbonneeController } from './abonnee.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Abonnee } from './entities/abonnee.entity';
import { Parent } from 'src/parent/entities/parent.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Abonnee, Parent])],
  controllers: [AbonneeController],
  providers: [AbonneeService],
})
export class AbonneeModule {}
