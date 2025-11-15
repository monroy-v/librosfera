import { Module } from '@nestjs/common';
import { UsuController } from './usu.controller';
import { UsuService } from './usu.service';

@Module({
  controllers: [UsuController],
  providers: [UsuService]
})
export class UsuModule {}
