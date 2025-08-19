import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Parent } from './entities/parent.entity';
import { Repository } from 'typeorm';
import { typeParent } from './entities/typeParent.enum';

@Injectable()
export class ParentService {

  constructor(
@InjectRepository(Parent) private parentRepository: Repository<Parent>
  ){}

  async create(createParentDto: CreateParentDto): Promise<Parent> {
    
    if(createParentDto.typeParent){
      const newParent = this.parentRepository.create({
        ...createParentDto,
        role: "parent",
      });
      return this.parentRepository.save(newParent);

    }else{

      const newParent = this.parentRepository.create({
        ...createParentDto,
        role: "parent",
        typeParent: typeParent.P,
      });
      return this.parentRepository.save(newParent);

    }
  
  
  }
 
  async findAll() {
    const parents = await this.parentRepository.find() ;
    if (parents.length === 0) {
      throw new NotFoundException('pas de parents') ;
    }
    return parents ;
  }

  async findOne(id: number) {
    const parent = await this.parentRepository.findOneBy({ id }) ;
    if (!parent) {
      throw new NotFoundException('pas de parent') ;
    }
    return parent ;
  }

  async update(id: number, updateParentDto: UpdateParentDto) {
    const parent = await this.parentRepository.findOneBy({ id }) ;
    if (!parent) {
      throw new NotFoundException('pas de parent') ;
    }
    return this.parentRepository.save(parent);
  }

  async remove(id: number) {
    const parent = await this.parentRepository.findOneBy({ id }) ;
    if (!parent) {
      throw new NotFoundException('pas de parent') ;
    }
    await this.parentRepository.delete(id) ;
    return id;
  }
}
