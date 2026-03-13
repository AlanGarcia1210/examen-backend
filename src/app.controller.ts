import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { VideojuegosService } from './app.service';
import { Videojuego } from './videojuego.entity';

@Controller('videojuegos') // Endpoint base: /videojuegos [cite: 28]
export class AppController {
  constructor(private readonly videojuegosService: VideojuegosService) {}

  @Get()
  listarTodos() {
    return this.videojuegosService.findAll();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: string) {
    return this.videojuegosService.findOne(Number(id));
  }

  @Post()
  crear(@Body() nuevoVideojuego: Videojuego) {
    return this.videojuegosService.create(nuevoVideojuego);
  }

  @Put(':id')
  actualizar(@Param('id') id: string, @Body() datosActualizados: Partial<Videojuego>) {
    return this.videojuegosService.update(Number(id), datosActualizados);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.videojuegosService.remove(Number(id));
  }
}