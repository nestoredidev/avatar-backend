import {Entity, PrimaryGeneratedColumn, Column, OneToMany} from 'typeorm'
import {OrderEntity} from "./OrderEntity.js";

@Entity("users")
export class UserEntity {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({type: 'varchar'})
    name!: string

    @OneToMany(() => OrderEntity, (order) => order.user)
    orders!: OrderEntity[]
}
