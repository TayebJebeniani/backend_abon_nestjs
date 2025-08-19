import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAbonnementDto } from './dto/create-abonnement.dto';
import { UpdateAbonnementDto } from './dto/update-abonnement.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Abonnement } from './entities/abonnement.entity';
import { Repository } from 'typeorm';
import { Abonnee } from 'src/abonnee/entities/abonnee.entity';
import { Agence } from 'src/agence/entities/agence.entity';

@Injectable()
export class AbonnementService {

  constructor(
    @InjectRepository(Abonnement) private myRepository: Repository<Abonnement>, 
    @InjectRepository(Abonnee) private ARepository: Repository<Abonnee>,
    @InjectRepository(Agence) private AgRepository: Repository<Agence>
    
  ) { }

  async create(createAbonnementDto: CreateAbonnementDto) : Promise<Abonnement> {
    const abonnee = await this.ARepository.findOne({
      where:{id:createAbonnementDto.abonnee_id} , 
      relations : ["abonnements"]
    })
    if ( !abonnee) throw new NotFoundException('abonnee not found')

      const agence = await this.AgRepository.findOne({
        where:{id:createAbonnementDto.agence_id} , 
        relations : ["abonnements"]
      })
      if ( !agence) throw new NotFoundException('agence not found')
    const new_rec = await this.myRepository.create({...createAbonnementDto , abonnee_id:abonnee , agence_id :agence});
    return this.myRepository.save(new_rec);
  }

  async findAll() {
    const recs = await this.myRepository.find();
    if (recs.length === 0) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    return recs;
  }

  async findOne(id: number) {
    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    return myRec;
  }

  async update(id: number, updateAbonnementDto: UpdateAbonnementDto) {
    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    const new_rec = await this.myRepository.preload({id  , ...updateAbonnementDto});
    if(!new_rec){
      throw new NotFoundException(`Enregistrement  #${id} not found`);
    }
    return this.myRepository.save(new_rec);
  }

  async remove(id: number) {
    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    await this.myRepository.delete(id);
    return id;
  }
}
