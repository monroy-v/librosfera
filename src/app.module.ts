import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuModule } from './usu/usu.module';
import { LibroModule } from './libro/libro.module';
import { IntercambioModule } from './intercambio/intercambio.module';
import { ReseñaModule } from './reseña/reseña.module';
import { FacturaModule } from './factura/factura.module';

@Module({
  imports: [UsuModule, LibroModule, IntercambioModule, ReseñaModule, FacturaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
