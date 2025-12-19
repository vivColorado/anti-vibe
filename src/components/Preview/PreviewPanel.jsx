import React, { useState } from 'react';
import styles from './PreviewPanel.module.css';

const PreviewPanel = () => {
    const [activeTab, setActiveTab] = useState('preview');

    return (
        <div className={styles.previewPanel}>
            <div className={styles.toolbar}>
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'preview' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('preview')}
                    >
                        Preview
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'code' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('code')}
                    >
                        Code
                    </button>
                </div>
                <div className={styles.actions}>
                    <button className={styles.actionButton}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </button>
                </div>
            </div>

            <div className={styles.content}>
                {activeTab === 'preview' ? (
                    <div className={styles.previewContainer}>
                        <div className={styles.placeholder}>
                            <div className={styles.placeholderIcon}>⚛️</div>
                            <h3>Your project preview will appear here</h3>
                            <p>Start chatting to generate code.</p>
                        </div>
                    </div>
                ) : (
                    <div className={styles.codeContainer}>
                        <pre><code>// Code will appear here</code></pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PreviewPanel;
