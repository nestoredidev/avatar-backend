import 'reflect-metadata'
import {DataSource} from 'typeorm'
import dotenv from 'dotenv'
import {UserEntity} from '../entities/UserEntity.js'
import {OrderEntity} from "../entities/OrderEntity.js";
import {OrderItemEntity} from "../entities/OrderItemEntity.js";

dotenv.config()

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true, // solo modo desarrollo
    logging: false,
    entities: [UserEntity, OrderEntity, OrderItemEntity],
})
