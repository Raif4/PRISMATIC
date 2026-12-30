// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import './styles.scss';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppstoreOutlined, PartitionOutlined, SnippetsOutlined } from '@ant-design/icons';
import Button from 'antd/lib/button';
import Spin from 'antd/lib/spin';
import { getCore } from 'cvat-core-wrapper';

interface OverviewData {
    projects: { id: number; name: string }[];
    tasks: { id: number; name: string }[];
    counts: number[];
}

export default function WorkspaceOverview(): JSX.Element {
    const [data, setData] = useState<OverviewData | null>(null);
    const [error, setError] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;
        const core = getCore();
        setError(false);
        setData(null);
        Promise.all([
            core.projects.get({ page: 1, pageSize: 5 }),
            core.tasks.get({ page: 1, pageSize: 5 }),
            core.jobs.get({ page: 1, pageSize: 1 }),
        ]).then(([projects, tasks, jobs]) => {
            if (active) {
                setData({
                    projects: projects.map(({ id, name }) => ({ id, name })),
                    tasks: tasks.map(({ id, name }) => ({ id, name })),
                    counts: [projects.count, tasks.count, jobs.count],
                });
            }
        }).catch(() => {
            if (active) setError(true);
        });
        return () => { active = false; };
    }, [attempt]);

    const retry = useCallback(() => setAttempt((value) => value + 1), []);

    return (
        <main className='prismatic-overview'>
            <header className='prismatic-overview-hero'>
                <div>
                    <div className='prismatic-overview-eyebrow'>Computer Vision Intelligence Platform</div>
                    <h1>Workspace overview</h1>
                    <p>See beyond the pixels.</p>
                </div>
                <svg viewBox='0 0 180 140' aria-hidden='true' className='prismatic-overview-art'>
                    <g fill='none' stroke='currentColor' strokeWidth='1'>
                        <path d='M90 8 165 48 165 93 90 133 15 93 15 48Z M15 48 90 89 165 48 M90 89V133' />
                        <path d='M65 22 140 62 140 106 M40 35 115 75 115 119 M115 22 40 62 40 106 M140 35 65 75 65 119' />
                    </g>
                </svg>
            </header>
            {error ? (
                <section className='prismatic-overview-panel' role='alert'>
                    <p>Workspace data could not be loaded.</p>
                    <Button onClick={retry}>Try again</Button>
                </section>
            ) : !data ? <Spin className='prismatic-overview-loading' /> : (
                <>
                    <section aria-label='Workspace resources' className='prismatic-overview-stats'>
                        {[
                            { title: 'Projects', path: '/projects', icon: <AppstoreOutlined /> },
                            { title: 'Tasks', path: '/tasks', icon: <SnippetsOutlined /> },
                            { title: 'Jobs', path: '/jobs', icon: <PartitionOutlined /> },
                        ].map(({ title, path, icon }, index) => (
                            <Link key={path} to={path} className='prismatic-overview-stat'>
                                <span className='prismatic-overview-icon'>{icon}</span>
                                <span>{title}</span>
                                <strong>{data.counts[index].toLocaleString()}</strong>
                            </Link>
                        ))}
                    </section>
                    <div className='prismatic-overview-lists'>
                        {[
                            { title: 'Projects', path: '/projects', items: data.projects },
                            { title: 'Tasks', path: '/tasks', items: data.tasks },
                        ].map(({ title, path, items }) => (
                            <section key={path} className='prismatic-overview-panel'>
                                <div className='prismatic-overview-panel-title'>
                                    <h2>{title}</h2>
                                    <Link to={path}>View all</Link>
                                </div>
                                {items.length ? items.map((item) => (
                                    <Link className='prismatic-overview-item' key={item.id} to={`${path}/${item.id}`}>
                                        <span>{item.name}</span><small>#{item.id}</small>
                                    </Link>
                                )) : <p>No {title.toLowerCase()} yet.</p>}
                            </section>
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}
