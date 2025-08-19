import { Controller, Get, Post, Body, Patch, Param, Delete, Res, Put, HttpStatus } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { response } from 'express';
import { updatPasswordDto } from './dto/udatePassword.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }

  @Get('/verify/:code')
  async verify(@Param('code') code: string, @Res() res){
    return this.userService.verifyUser(code, res) ;
  }

  @Put('/update/:id')
  async updatePassword(@Body()  UpdatPasswordDto : updatPasswordDto, @Res() res, @Param('id') id: number ){
    try {
      const updatedPassword = await this.userService.updatePassword(id, UpdatPasswordDto.password, UpdatPasswordDto.newPassword) ;
      return res.status(HttpStatus.OK).json({
        success: true, 
        message: "password updated"
      }) ;
    } catch (error) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success : false,
        message: "password not updated" + error
      })
    }
  }
}
