// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

interface Props {
    title: string;
    description: string;
}

export default function WorkspaceHeading({ title, description }: Props): JSX.Element {
    return (
        <header className='prismatic-workspace-heading'>
            <h1>{title}</h1>
            <p>{description}</p>
        </header>
    );
}
