import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOperateurDto } from './dto/create-operateur.dto';
import { UpdateOperateurDto } from './dto/update-operateur.dto';
import { Operateur } from './entities/operateur.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agence } from 'src/agence/entities/agence.entity';

@Injectable()
export class OperateurService {

  constructor(
    @InjectRepository(Operateur) private OperRepository: Repository<Operateur>,
    @InjectRepository(Agence) private AgRepository: Repository<Agence>

  ){}


  async create(createOperateurDto: CreateOperateurDto): Promise<Operateur> {
    const ag  = await this.AgRepository.findOne({
      where: {
        id: createOperateurDto.agence_id
      },
      relations:["operateurs"]
    })
    if(!ag) throw new NotFoundException("Agence not found")
    const new_oper = await this.OperRepository.create({...createOperateurDto, role: "operateur", agence_id: ag}) ;

    return this.OperRepository.save(new_oper) ;
  }

  async findAll() {
    const opers = await this.OperRepository.find() ;
    if (opers.length === 0) {
      throw new NotFoundException('pas de opérateurs') ;
    }
    return opers ;
  }

  async findOne(id: number) {
    const oper = await this.OperRepository.findOneBy({ id }) ;
    if (!oper) {
      throw new NotFoundException('pas e opérateur') ;
    }
    return oper ;
  }

  async update(id: number, updateOperateurDto: UpdateOperateurDto) {
    const oper = await this.OperRepository.findOneBy({ id }) ;
    if (!oper) {
      throw new NotFoundException('pas de opétaeurs') ;
    }
    const new_oper = await this.OperRepository.preload({id  , ...updateOperateurDto});
    if(!new_oper){
      throw new NotFoundException(`Opérateur #${id} not found`);
    }
    // const new_abonne = await this.abonneeRepository.findOneBy({ id }) ;
    return this.OperRepository.save(new_oper);
  }

  async remove(id: number) {
    const oper = await this.OperRepository.findOneBy({ id }) ;
    if (!oper) {
      throw new NotFoundException('pas de opérateur') ;
    }
    await this.OperRepository.delete(id) ;
    return id;
  } 
}
