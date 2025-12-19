import React from 'react';
import styles from './ChatPanel.module.css';

const ChatPanel = () => {
    return (
        <div className={styles.chatPanel}>
            <div className={styles.header}>
                <span className={styles.logo}>✦</span>
                <span className={styles.title}>九天Vibe Coding</span>
            </div>

            <div className={styles.messages}>
                <div className={styles.welcomeMessage}>
                    <h1>我能帮你构建什么？</h1>
                    <p>我可以帮你创建 Web 应用、组件等等。</p>
                </div>
            </div>

            <div className={styles.inputArea}>
                <div className={styles.inputContainer}>
                    <textarea
                        placeholder="输入后续问题..."
                        className={styles.input}
                        rows={1}
                    />
                    <button className={styles.sendButton}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatPanel;
