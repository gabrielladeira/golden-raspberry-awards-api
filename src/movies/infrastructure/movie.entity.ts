import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'movies' })
export class MovieEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  year!: number;

  @Column({ type: 'varchar' })
  title!: string;

  @Column({ type: 'varchar' })
  studios!: string;

  @Column({ type: 'varchar' })
  producers!: string;

  @Column({ type: 'boolean', default: false })
  winner!: boolean;
}
