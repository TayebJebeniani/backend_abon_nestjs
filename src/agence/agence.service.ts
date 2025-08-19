import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAgenceDto } from './dto/create-agence.dto';
import { UpdateAgenceDto } from './dto/update-agence.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Agence } from './entities/agence.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AgenceService {
    constructor(
      @InjectRepository(Agence) private myRepository: Repository<Agence>
    ) { }

  async createAgence(createAgenceDto: CreateAgenceDto): Promise<Agence> {
    const myRec = await this.myRepository.create(createAgenceDto);
    return this.myRepository.save(myRec);

  }

  async findAll() {
    const records = await this.myRepository.find();
    if (records.length === 0) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    return records;
  }

  async findOne(id: number) {
    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    return myRec;
  }

  async update(id: number, updateAgenceDto: UpdateAgenceDto) {
    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    const new_rec = await this.myRepository.preload({id  , ...updateAgenceDto});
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
