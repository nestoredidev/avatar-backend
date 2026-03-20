import {Column, Entity, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {OrderEntity} from "./OrderEntity.js";

@Entity("order_items")
export class OrderItemEntity {
    @PrimaryGeneratedColumn()
    id!: string;

    @Column({type: 'int', nullable: true})
    productId!: number;

    @ManyToOne(() => OrderEntity, (item) => item.user, {
        onDelete: "CASCADE",
    })
    order!: OrderEntity;

    @Column({type: 'varchar', nullable: true, length: 50})
    sku!: string;

    @Column({type: 'decimal', precision: 10, scale: 2, default: 0})
    price!: number;

    @Column({type: 'int', nullable: true})
    quantity!: number;

}