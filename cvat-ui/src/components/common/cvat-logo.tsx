// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

export function PrismaticMark(): JSX.Element {
    return (
        <svg viewBox='0 0 40 40' aria-hidden='true' className='prismatic-mark' fill='none'>
            <path d='M20 3 36 12.2v15.6L20 37 4 27.8V12.2L20 3Z' stroke='#8294ff' strokeWidth='2' />
            <path d='m4 12.2 16 9.4 16-9.4M20 21.6V37M12 7.6l16 9.3v15.5' stroke='#8294ff' strokeWidth='2' />
            <path d='m20 3 16 9.2-8 4.7-16-9.3L20 3Z' fill='#a18aff' fillOpacity='.65' />
            <path d='m4 12.2 16 9.4v8L4 20.2v-8Z' fill='#467dff' fillOpacity='.65' />
        </svg>
    );
}

function CVATLogo(): JSX.Element {
    return (
        <span className='cvat-logo-icon prismatic-logo' aria-label='PRISMATIC'>
            <PrismaticMark />
            <span className='prismatic-wordmark'>PRISMATIC</span>
        </span>
    );
}

export default React.memo(CVATLogo);
