import React from 'react';
import { Link } from 'react-router';

const PaymentCancelled = () => {
    return (
        <div>
            <h2 className="text-4xl font-bold text-accent">Payment Cancelled</h2>
            <Link to={"/dashboard/my-parcels"} className='btn btn-outline'>Try Again</Link>
        </div>
    );
};

export default PaymentCancelled;