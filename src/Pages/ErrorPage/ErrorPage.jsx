import React from 'react';
import errorMsg from '../../assets/error-404.png'
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center mt-36'>
            <img src={errorMsg} alt="" />
            <h1 className='text-2xl font-bold'>Oops, page not found!</h1>
            <p className='text-gray-500'>The page you are looking for is not available.</p>
            <Link className='bg-purple-500 p-4 rounded-xl mt-2.5' to="/">Go Back!</Link>
        </div>
    );
};

export default ErrorPage;