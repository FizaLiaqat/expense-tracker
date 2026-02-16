import React from 'react';
import { LuArrowBigRight } from 'react-icons/lu';
import moment from 'moment'
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const RecentTransactions = ({transactions, onSeeMore}) => {
    return (
        <div className='card'>
            <div className='flex items-center justify-between'>
             <h5 className='text-lg'>Recent Transactions</h5> 

             <button className='card-btn' onClick={onSeeMore}>
                See All <LuArrowBigRight className='text-base'/>
             </button>  
            </div>

            <div className='mt-6'>
                {transactions?.slice(0,5)?.map((items) => (
                 <TransactionInfoCard
                 key={items._id}
                 title={items.type == 'expense' ? items.category : items.source}
                 icon={items.icon}
                 date={moment(items.date).format("Do MMM YYYY")}
                 amount={items.amount}
                 type={items.type}
                 hideDeleteBtn
                 />
                ))}
            </div> 
        </div>
    );
};

export default RecentTransactions