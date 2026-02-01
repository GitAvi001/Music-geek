import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MusicService } from './music.service';
import { MusicResolver } from './music.resolver';
import { Music } from './music.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Music])],
    providers: [MusicResolver, MusicService],
})
export class MusicModule { }
