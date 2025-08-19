import { PartialType } from '@nestjs/mapped-types';
import { CreateAbonneeDto } from './create-abonnee.dto';

export class UpdateAbonneeDto extends PartialType(CreateAbonneeDto) {}
