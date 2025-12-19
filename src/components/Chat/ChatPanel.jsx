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
                    <h1>What can I help you build?</h1>
                    <p>I can help you create web apps, components, and more.</p>
                </div>
            </div>

            <div className={styles.inputArea}>
                <div className={styles.inputContainer}>
                    <textarea
                        placeholder="Ask a follow-up..."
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
