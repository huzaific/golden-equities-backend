import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ApiKey {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    descriptor: string;

    @Column()
    value: string;

    @Column()
    hashedValue: string;

    @Column({ default: true })
    isActive: boolean;

}
