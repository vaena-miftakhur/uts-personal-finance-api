import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import type { Accounts } from '../../accounts/entities/accounts-entity.js';
import type { Category } from '../../categories/entities/category-entity.js';
import { TransactionDetails } from './transaction.details-entity.js';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne('Accounts', 'transactions', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'account_id' })
  account: Accounts;

  @ManyToOne('Category', 'transactions', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ type: 'varchar', length: 20 })
  type: string; // 'income' atau 'expense'

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => parseFloat(value),
    },
  })
  amount: number;

  @Column({ name: 'transaction_date', type: 'date' })
  transactionDate: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @OneToMany(() => TransactionDetails, (d) => d.transaction)
  details: TransactionDetails[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}