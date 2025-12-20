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
                        预览
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'code' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('code')}
                    >
                        代码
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
                        <iframe
                            src="http://localhost:8080"
                            title="Sandbox Preview"
                            className={styles.iframe}
                            style={{ width: '100%', height: '100%', border: 'none' }}
                        />
                    </div>
                ) : (
                    <div className={styles.codeContainer}>
                        <pre><code>// 代码将显示在这里</code></pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PreviewPanel;
