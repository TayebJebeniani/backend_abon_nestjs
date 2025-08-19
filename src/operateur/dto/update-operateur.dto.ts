import { PartialType } from '@nestjs/mapped-types';
import { CreateOperateurDto } from './create-operateur.dto';

export class UpdateOperateurDto extends PartialType(CreateOperateurDto) {}
