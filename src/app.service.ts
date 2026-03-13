import { Injectable } from '@nestjs/common';
import { Videojuego } from './videojuego.entity';

@Injectable()
export class VideojuegosService {
  // Arreglo obligatorio para almacenamiento en memoria 
  private videojuegos: Videojuego[] = []; 
  private idCounter = 1;

  // 1. Listar registros (GET /entidades) 
  findAll(): Videojuego[] {
    return this.videojuegos;
  }

  // 2. Obtener un registro por id (GET /entidades/:id) 
  findOne(id: number): Videojuego | undefined {
    return this.videojuegos.find(v => v.id === id);
  }

  // 3. Crear registro (POST /entidades) [cite: 33, 34, 35]
  create(videojuego: Videojuego): Videojuego {
    videojuego.id = this.idCounter++;
    this.videojuegos.push(videojuego);
    return videojuego;
  }

  // 4. Actualizar registro (PUT /entidades/:id) 
  update(id: number, data: Partial<Videojuego>): Videojuego | null {
    const index = this.videojuegos.findIndex(v => v.id === id);
    if (index !== -1) {
      this.videojuegos[index] = { ...this.videojuegos[index], ...data };
      return this.videojuegos[index];
    }
    return null;
  }

  // 5. Eliminar registro (DELETE /entidades/:id) [cite: 39, 40, 41]
  remove(id: number) {
    this.videojuegos = this.videojuegos.filter(v => v.id !== id);
    return { deleted: true };
  }
}