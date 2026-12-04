import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PlayersService } from './players.service.js';
import { CreatePlayerDto } from './dto/create-player.dto.js';
import { UpdatePlayerDto } from './dto/update-player.dto.js';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  // @Post()
  // create(@Body() createPlayerDto: CreatePlayerDto) {
  //   return this.playersService.create(createPlayerDto);
  // }

  // @Get()
  // findAll() {
  //   return this.playersService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.playersService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updatePlayerDto: UpdatePlayerDto) {
  //   return this.playersService.update(+id, updatePlayerDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.playersService.remove(+id);
  // }

  @Post(':id/roll')
  roll(@Param('id', ParseIntPipe) id: number) {
    return this.playersService.roll(id);
  }

  @Post(':id/transfer')
  transfer(
    @Param('id', ParseIntPipe) id: number,
    @Body() presentDto: CreatePlayerDto,
  ) {
    return this.playersService;
  }
}
