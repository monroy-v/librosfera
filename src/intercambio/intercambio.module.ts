import { Module } from '@nestjs/common';
import { IntercambioController } from './intercambio.controller';
import { IntercambioService } from './intercambio.service';

@Module({
  controllers: [IntercambioController],
  providers: [IntercambioService]
})
export class IntercambioModule {}
