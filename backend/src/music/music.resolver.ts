import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MusicService } from './music.service';
import { Music } from './music.entity';
import { CreateMusicInput } from './dto/create-music.input';
import { UpdateMusicInput } from './dto/update-music.input';


@Resolver(() => Music)
export class MusicResolver {
    constructor(private readonly musicService: MusicService) { }

    @Query(() => [Music], { name: 'getMusics' })
    findAll() {
        return this.musicService.findAll();
    }

    @Query(() => Music, { name: 'getMusic' })
    findOne(@Args('id', { type: () => Int }) id: number) {
        return this.musicService.findOne(id);
    }

    @Mutation(() => Music)
    createMusic(@Args('createMusicInput') createMusicInput: CreateMusicInput) {
        return this.musicService.create(createMusicInput);
    }

    @Mutation(() => Music)
    updateMusic(@Args('updateMusicInput') updateMusicInput: UpdateMusicInput) {
        return this.musicService.update(updateMusicInput.id, updateMusicInput);
    }

    @Mutation(() => Music)
    removeMusic(@Args('id', { type: () => Int }) id: number) {
        return this.musicService.remove(id);
    }
}
