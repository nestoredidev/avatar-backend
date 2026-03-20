import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne, OneToMany,
    PrimaryGeneratedColumn, UpdateDateColumn
} from "typeorm";
import {UserEntity} from "./UserEntity.js";
import {OrderItemEntity} from "./OrderItemEntity.js";

@Entity("orders")
export class OrderEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => UserEntity, (user) => user.orders)
    user!: UserEntity;

    @Column({type: 'decimal', precision: 10, scale: 2, default: 0})
    total!: number;

    @OneToMany(() => OrderItemEntity, (order) => order.order, {
        cascade: true,
    })
    items!: OrderItemEntity[];

    @CreateDateColumn({type: "timestamptz"})
    createdAt!: Date;

    @UpdateDateColumn({type: "timestamptz"})
    updatedAt!: Date;
}