import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity()
export class Music {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    music_name: string;

    @Field()
    @Column()
    singer_name: string;

    @Field(() => Int)
    @Column()
    released_year: number;
}
