import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OperateurService } from './operateur.service';
import { CreateOperateurDto } from './dto/create-operateur.dto';
import { UpdateOperateurDto } from './dto/update-operateur.dto';

@Controller('operateur')
export class OperateurController {
  constructor(private readonly operateurService: OperateurService) {}

  @Post()
  create(@Body() createOperateurDto: CreateOperateurDto) {
    return this.operateurService.create(createOperateurDto);
  }

  @Get()
  findAll() {
    return this.operateurService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.operateurService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOperateurDto: UpdateOperateurDto) {
    return this.operateurService.update(+id, updateOperateurDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.operateurService.remove(+id);
  }
}
