import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlayerDto } from './dto/create-player.dto.js';
import { UpdatePlayerDto } from './dto/update-player.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

const WEAPON_PRICE = 3000;
const TRANSFER_FEE = 500;
const WEAPON_TYPES = ['sword', 'bow', 'gun'];
const MIN_ATK = 10;
const MAX_ATK = 100;


@Injectable()
export class PlayersService {
  constructor(private readonly db: PrismaService) {}
  // create(createPlayerDto: CreatePlayerDto) {
  //   return 'This action adds a new player';
  // }

  // findAll() {
  //   return `This action returns all players`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} player`;
  // }

  // update(id: number, updatePlayerDto: UpdatePlayerDto) {
  //   return `This action updates a #${id} player`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} player`;
  // }

  roll(id: number) {
    return this.db.$transaction(async (tx) => {
      const player = await tx.player.findUnique({ where: { id } });
      if (!player) {
        throw new NotFoundException('A játékos nem létezik');
      }
      if (player.coins < WEAPON_PRICE) {
        throw new ConflictException('Nincs elég coin a fegyver vásárlásához')
      }

      await tx.player.update({
        where: { id },
        data: { coins: {decrement: WEAPON_PRICE} }
      });

      
    })
  }
}
