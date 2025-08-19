import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAbonneeDto } from './dto/create-abonnee.dto';
import { UpdateAbonneeDto } from './dto/update-abonnee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Abonnee } from './entities/abonnee.entity';
import { Repository } from 'typeorm';
import { Parent } from 'src/parent/entities/parent.entity';
import { throwError } from 'rxjs';

import * as  crypto from 'crypto'
import { MailerService, MailerModule } from '@nestjs-modules/mailer';

@Injectable()
export class AbonneeService {
  constructor(
    @InjectRepository(Abonnee) private abonneeRepository: Repository<Abonnee>,
    @InjectRepository(Parent) private parentRepository: Repository<Parent>,
    private MailerService: MailerService
  ) { }

  async generateCode() : Promise<string> {
    return crypto.randomBytes(3).toString("hex").toUpperCase()
  }

  async create(createAbonneeDto: CreateAbonneeDto): Promise<Abonnee> {
    
    const myCode = await this.generateCode();
    let new_abonne;

    if(createAbonneeDto.parent_id){


      const parent = await this.parentRepository.findOne({
        where : {
          id: createAbonneeDto.parent_id
        },
        relations: ["enfants"]
      })
      if (!parent) {
        throw new NotFoundException("Parent not found") ;
      }
      new_abonne = await this.abonneeRepository.create({...createAbonneeDto, role:"abonne", parent_id: parent, code: myCode});
    
    }else{
      new_abonne = await this.abonneeRepository.create({...createAbonneeDto, role:"abonne", code: myCode});
      
    }
  
    const mailOptions = {
      from: "tayebjebeniani@gmail.com",
      to: createAbonneeDto.email,
      subject : "Véification mail",
      text: `Votre code de vérification est : ${myCode}`,
      html: `<h3>Votre code de vérification est : <strong><a href="http://0.0.0.0:3000/user/verify/${myCode}">${myCode}</a></strong> </h3>`
    }
  await this.MailerService.sendMail(mailOptions) ;
  return this.abonneeRepository.save(new_abonne);

  }

  async findAll(): Promise<Abonnee[]> {
    const abonnees = await this.abonneeRepository.find();
    if (abonnees.length === 0) {
      throw new NotFoundException('pas d abonnées');
    }
    return abonnees;

  }

  async findOne(id: number): Promise<Abonnee> {
    const abonne = await this.abonneeRepository.findOneBy({ id });
    if (!abonne) {
      throw new NotFoundException('pas d abonnée');
    }
    return abonne;
  }

  async update(id: number, updateAbonneeDto: UpdateAbonneeDto) {
    const abonne = await this.abonneeRepository.findOneBy({ id });
    if (!abonne) {
      throw new NotFoundException('pas d abonnée');
    }
    const new_abonne = await this.abonneeRepository.preload({id  , ...updateAbonneeDto});
    if(!new_abonne){
      throw new NotFoundException(`Abonnee #${id} not found`);
    }
    // const new_abonne = await this.abonneeRepository.findOneBy({ id }) ;
    return this.abonneeRepository.save(new_abonne);
  }

  async remove(id: number) {
    const abonne = await this.abonneeRepository.findOneBy({ id });
    if (!abonne) {
      throw new NotFoundException('pas d abonnée');
    }
    await this.abonneeRepository.delete(id);
    return id;
  }
}
