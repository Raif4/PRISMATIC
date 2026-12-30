// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import './styles.scss';
import React from 'react';
import { CombinedState } from 'reducers';
import { usePlugins } from 'utils/hooks';
import Layout from 'antd/lib/layout';
import { Col, Row } from 'antd/lib/grid';
import Title from 'antd/lib/typography/Title';
import CVATLogo from 'components/common/cvat-logo';

interface SignInLayoutComponentProps {
    children: JSX.Element | JSX.Element[];
}

interface Sizes {
    xs?: { span: number };
    sm?: { span: number };
    md?: { span: number };
    lg?: { span: number };
    xl?: { span: number };
    xxl?: { span: number };
}

interface FormSizes {
    wrapper: Sizes;
    form: Sizes;
}

export const formSizes: FormSizes = {
    wrapper: {
        xs: { span: 24 },
        sm: { span: 24 },
        md: { span: 24 },
        lg: { span: 24 },
        xl: { span: 15 },
        xxl: { span: 12 },
    },
    form: {
        xs: { span: 22 },
        sm: { span: 18 },
        md: { span: 16 },
        lg: { span: 16 },
        xl: { span: 16 },
        xxl: { span: 16 },
    },
};

const titleSizes: Sizes = {
    xs: { span: 0 },
    sm: { span: 0 },
    md: { span: 0 },
    lg: { span: 0 },
    xl: { span: 8 },
    xxl: { span: 10 },
};

function SigningFooter(): JSX.Element | null {
    const footerItems = usePlugins((state: CombinedState) => state.plugins.components.signingLayout.footer.items);
    if (!footerItems.length) return null;
    return (
        <footer className='cvat-signing-footer'>
            <Row justify='center'>
                <Col {...titleSizes} />
                <Col {...formSizes.wrapper}>
                    <Row justify='center'>
                        <Col {...formSizes.form}>
                            {[...footerItems].sort((a, b) => a.weight - b.weight).map(
                                ({ component: Component }, index) => <Component key={index} />,
                            )}
                        </Col>
                    </Row>
                </Col>
            </Row>
        </footer>
    );
}

function SignInLayout(props: SignInLayoutComponentProps): JSX.Element {
    const { children } = props;
    const { Content, Header } = Layout;

    const logoSizes = {
        xs: { span: 21 },
        sm: { span: 21 },
        md: { span: 21 },
        lg: { span: 21 },
        xl: { span: 21 },
        xxl: { span: 22 },
    };
    return (
        <Layout>
            <Header className='cvat-signing-header'>
                <Row className='cvat-signing-header-logo-wrapper' justify='center' align='middle'>
                    <Col {...logoSizes}>
                        <CVATLogo />
                    </Col>
                </Row>
            </Header>
            <Layout className='cvat-signing-layout'>
                <Content>
                    <Row justify='center' align='middle' style={{ height: '100%' }}>
                        <Col {...titleSizes} className='cvat-signing-title'>
                            <div className='prismatic-signing-eyebrow'>Computer Vision Intelligence Platform</div>
                            <Title>See beyond the pixels.</Title>
                        </Col>
                        {children}
                    </Row>
                </Content>
                <SigningFooter />
            </Layout>
        </Layout>
    );
}

export default SignInLayout;
