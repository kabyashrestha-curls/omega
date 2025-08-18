"use client";

import React from 'react';
import Link from 'next/link';

const SimpleBreadcrumbTest: React.FC = () => {
    return (
        <div style={{
            background: 'white',
            border: '2px solid blue',
            padding: '10px',
            margin: '10px 0'
        }}>
            <nav>
                <Link href="/" style={{ color: 'blue', textDecoration: 'underline' }}>
                    🏠 Home
                </Link>
                {' > '}
                <span style={{ color: 'black', fontWeight: 'bold' }}>
                    Properties (TEST BREADCRUMB)
                </span>
            </nav>
        </div>
    );
};

export default SimpleBreadcrumbTest;
