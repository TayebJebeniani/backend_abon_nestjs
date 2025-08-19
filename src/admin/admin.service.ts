import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';

@Injectable()
export class AdminService {

  constructor(
    @InjectRepository(Admin) private adminRepository: Repository<Admin>
  ){}

  async create(createAdminDto: CreateAdminDto) {
    const new_admin = await this.adminRepository.create({...createAdminDto, role: "admin"}) ;
    return this.adminRepository.save(new_admin) ;
  }

  async findAll() {
    const admins = await this.adminRepository.find() ;
    if (admins.length === 0) {
      throw new NotFoundException('pas de opérateurs') ;
    }
    return admins ;
  }

  async findOne(id: number) {
    const admin = await this.adminRepository.findOneBy({ id }) ;
    if (!admin) {
      throw new NotFoundException('pas de admin') ;
    }
    return  admin ;
  }

  async update(id: number, updateAdminDto: UpdateAdminDto) {
    const admin = await this.adminRepository.findOneBy({ id }) ;
    if (!admin) {
      throw new NotFoundException('pas de de admin') ;
    }
    const new_admin = await this.adminRepository.preload({id  , ...updateAdminDto});
    if(!new_admin){
      throw new NotFoundException(`admin #${id} not found`);  
  }
  return this.adminRepository.save(new_admin);
}

  async remove(id: number) {
    const admin = await this.adminRepository.findOneBy({ id }) ;
    if (!admin) {
      throw new NotFoundException('pas de admin ') ;
    }
    await this.adminRepository.delete(id) ;
    return id;
  }
}
