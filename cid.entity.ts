import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('cid')
export class Cid {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    unique: true,
  })
  codigo!: string;

  @Column()
  descricao!: string;
}