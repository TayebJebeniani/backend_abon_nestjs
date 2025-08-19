import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { join } from 'path';
import * as   argon2 from 'argon2' 
import { match } from 'assert';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private myRepository: Repository<User>,
  ) { }


  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all user`;
  }

 async findOne(id: number): Promise<User> {
    const user = await this.myRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('pas d user');
    }
    return user;
  }

  async findByEmail(email: string) : Promise<User>{
    const user = await this.myRepository.findOne({
      where:{email:email} , 
    }
    )
    if(!user){
      throw new NotFoundException("User not found") ;
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {

    const myRec = await this.myRepository.findOneBy({ id });
    if (!myRec) {
      throw new NotFoundException('Aucun enregistrement trouvé');
    }
    const new_rec = await this.myRepository.preload({id  , ...updateUserDto});
    if(!new_rec){
      throw new NotFoundException(`Enregistrement  #${id} not found`);
    }
    return this.myRepository.save(new_rec);
  
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async verifyUser(myCode: string, res:any): Promise<string> {
    try {
      const existing = await this.myRepository.findOne({
        where: {code : myCode}
      });
      if (!existing) {
        return res.sendFile(join(__dirname+"../../../template/erreur.html")) ;
      }
      existing.isVerified = true ;
      existing.code = '';
      await this.myRepository.save(existing) ;
      return res.sendFile(join(__dirname+"../../../template/correct.html")) ;
    } catch (error) {
      return res.sendFile(join(__dirname+"../../../template/erreur.html")) ;
    }
  }

  async updateToken(id: any, token: string){
    const user = await this.myRepository.update(id, {refreshToken: token}) ;
    if(user.affected==0) {
      throw new NotFoundException("user not found !");
    }
    return this.myRepository.findOne({where: {id}}) ;
  }

  async saveUser(user:User) : Promise<User> {
    return this.myRepository.save(user) ;
  }

  async updatePassword(userId: number, password : string, newPassword: string){
    const user = await this.myRepository.findOneBy({ id: userId}) ;
    if (!user){
      throw new NotFoundException("user not found") ;
    }

    const matching = await argon2.verify(user.password, password) ;
    if (!matching) {
      throw new BadRequestException("old password is incorrect") ;
    }
    user.password = newPassword ;
    await this.myRepository.save(user) ;
    return {
      success : true,
      message: "password updated successfully"
    } ;
  }
}
