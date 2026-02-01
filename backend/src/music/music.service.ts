import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { Music } from './music.entity';
import { CreateMusicInput } from './dto/create-music.input';

@Injectable()
export class MusicService {
    constructor(
        @InjectRepository(Music)
        private musicRepository: Repository<Music>,
    ) { }

    findAll(): Promise<Music[]> {
        return this.musicRepository.find();
    }

    async findOne(id: number): Promise<Music> {
        const music = await this.musicRepository.findOneBy({ id });
        if (!music) {
            throw new NotFoundException(`Music with ID ${id} not found`);
        }
        return music;
    }

    create(createMusicInput: CreateMusicInput): Promise<Music> {
        const music = this.musicRepository.create(createMusicInput);
        return this.musicRepository.save(music);
    }

    async update(id: number, updateMusicInput: any): Promise<Music> {
        await this.musicRepository.update(id, updateMusicInput);
        return this.findOne(id);
    }

    async remove(id: number): Promise<Music> {
        const music = await this.findOne(id);
        await this.musicRepository.delete(id);
        return music;
    }
}
