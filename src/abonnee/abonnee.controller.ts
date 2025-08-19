import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res, UseInterceptors, UploadedFile, UseGuards } from '@nestjs/common';
import { AbonneeService } from './abonnee.service';
import { CreateAbonneeDto } from './dto/create-abonnee.dto';
import { UpdateAbonneeDto } from './dto/update-abonnee.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import {diskStorage} from 'multer'; 
import {extname} from 'path'; 
import { RefreshTokenGuard } from 'src/common/guards/refreshToken.guard';
import { ApiBody, ApiConsumes, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags("abonnee")
@Controller('abonnee')
export class AbonneeController {
  constructor(private readonly abonneeService: AbonneeService) {}

  @Post()
  @ApiOperation({
    summary: "Créernouveau abonné" 
  })
  @ApiResponse({
    status: 201,
    description: "abonnée créer avec succes"
  })
  @ApiResponse({
    status: 400,
    description: "Erreur Création abonnée"
  })
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        cin: {type: "string"},
        prenom: {type: "string"},
        nom: {type: "string"},
        adresse: {type: "string"},
        tel: {type: "string"},
        email: {type: "string"},
        password: {type: "string"},
        role: {type: "string", default: "abonnee"},
        inscription: {type: "string"},
        datenaisse: {type: "string"},
        photo: {type: "string", format: "binary"},
      }
    }
  })
  @UseInterceptors(FileInterceptor("photo", {
    storage:diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        cb(null , `${new Date().getTime()}${extname(file.originalname)}`)}
    })
  }))

  async create(@Body() createAbonneeDto: CreateAbonneeDto, @Res() response, @UploadedFile() photo) {
    try {
      createAbonneeDto.photo= photo? photo.filename : null ; 

      const new_abonnee = await this.abonneeService.create(createAbonneeDto);
      return response.status(HttpStatus.CREATED).json(
        {        
          message: "Abonnee créé avec succès" ,
          new_abonnee
      }
      )
    } catch (error) {
      return (response.status(HttpStatus.BAD_REQUEST).json({
        statusCode: 400,
        message: "Erreur Création Abonnee" + error
      }))
    }
  }

  @Get()
  @ApiOperation({
    summary: "get  all abonné " 
  })
  @ApiResponse({
    status: 201,
    description: "les abonnées recuperer  avec succes"
  })
  @ApiResponse({
    status: 404,
    description: "les abonnées n'est pas recuperer "
  })
  async findAll(@Res() response) {
    try {
      const abonnees = await  this.abonneeService.findAll();
      return response.status(HttpStatus.ACCEPTED).json(
        {        
          message: "Abonnees récupérés avec succès" ,
          abonnees
      }
      )

    } catch (error) {
      response.status(HttpStatus.BAD_REQUEST).json({
        statusCode: 400,
        message: "pas de Abonnees" + error
      })
    }

    return this.abonneeService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: "get  abonné by id" 
  })
  @ApiResponse({
    status: 201,
    description: "abonnée recuperer  avec succes"
  })
  @ApiResponse({
    status: 404,
    description: "abonnée n'est pas recuperer  "
  })
  findOne(@Param('id') id: string) {
    return this.abonneeService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: "update abonné" 
  })
  @ApiResponse({
    status: 201,
    description: "abonnée mis a jour avec succes"
  })
  @ApiResponse({
    status: 400,
    description: "Erreur mise a jour abonnée"
  })
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        cin: {type: "string"},
        prenom: {type: "string"},
        nom: {type: "string"},
        adresse: {type: "string"},
        tel: {type: "string"},
        email: {type: "string"},
        password: {type: "string"},
        role: {type: "string", default: "abonnee"},
        inscription: {type: "string"},
        datenaisse: {type: "string"},
        photo: {type: "string", format: "binary"},
      }
    }
  })
  @UseInterceptors(FileInterceptor("photo", {
    storage:diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        cb(null , `${new Date().getTime()}${extname(file.originalname)}`)}
    })
  }))
  update(@Param('id') id: string, @Body() updateAbonneeDto: UpdateAbonneeDto, @UploadedFile() photo) {
    const new_photo = photo? photo.filename : null ; 

    if (new_photo) {
      updateAbonneeDto.photo = new_photo ;
    }

    return this.abonneeService.update(+id, updateAbonneeDto);
  }
  // @UseGuards(RefreshTokenGuard)
  @Delete(':id')
  @ApiOperation({
    summary: "delete abonné " 
  })
  @ApiResponse({
    status: 201,
    description: " abonnée suprimer  avec succes"
  })
  @ApiResponse({
    status: 404,
    description: "abonnées n'est pas supprimer  "
  })
  remove(@Param('id') id: string) {
    return this.abonneeService.remove(+id);
  }
}
