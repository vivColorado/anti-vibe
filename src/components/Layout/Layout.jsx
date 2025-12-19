import React from 'react';
import styles from './Layout.module.css';
import ChatPanel from '../Chat/ChatPanel';
import PreviewPanel from '../Preview/PreviewPanel';

const Layout = () => {
    return (
        <div className={styles.container}>
            <div className={styles.leftPanel}>
                <ChatPanel />
            </div>
            <div className={styles.divider}></div>
            <div className={styles.rightPanel}>
                <PreviewPanel />
            </div>
        </div>
    );
};

export default Layout;
