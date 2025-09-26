import React from 'react';

const Container = ({children}) => {
    return (
        <div className='lg:px-20'>
        <div className='max-w-[1440px] mx-auto'>
            {children}
        </div>
        </div>
    );
};

export default Container;