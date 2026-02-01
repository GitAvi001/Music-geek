import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateMusicInput {
    @Field()
    music_name: string;

    @Field()
    singer_name: string;

    @Field(() => Int)
    released_year: number;
}
