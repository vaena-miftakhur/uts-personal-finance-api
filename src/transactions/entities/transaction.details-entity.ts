import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Transaction } from "./transaction.entity.js";

@Entity({ name: 'transaction_details' })
export class TransactionDetails {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    transaction_id: string;

    @Column({ type: 'varchar', length: 100 })
    item_name: string;

    @Column({ type: 'int' })
    qty: number;

    @Column({ type: 'decimal', precision: 14, scale: 2 })
    price: number;

    @ManyToOne(() => Transaction, (t) => t.details, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'transaction_id' })
    transaction: Transaction;
}