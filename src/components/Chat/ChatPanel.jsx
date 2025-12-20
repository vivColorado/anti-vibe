import React, { useState } from 'react';
import styles from './ChatPanel.module.css';

const ChatPanel = () => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userMessage = { role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:3001/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userMessage.content }),
            });

            const data = await response.json();
            const botMessage = { role: 'assistant', content: data.output };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Could not connect to server.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.chatPanel}>
            <div className={styles.header}>
                <span className={styles.logo}>✦</span>
                <span className={styles.title}>九天Vibe Coding</span>
            </div>

            <div className={styles.messages}>
                {messages.length === 0 ? (
                    <div className={styles.welcomeMessage}>
                        <h1>我能帮你构建什么？</h1>
                        <p>我可以帮你创建 Web 应用、组件等等。</p>
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <div key={index} className={`${styles.message} ${styles[msg.role]}`}>
                            <div className={styles.messageContent}>
                                <pre>{msg.content}</pre>
                            </div>
                        </div>
                    ))
                )}
                {isLoading && <div className={styles.loading}>Running...</div>}
            </div>

            <div className={styles.inputArea}>
                <div className={styles.inputContainer}>
                    <textarea
                        placeholder="输入 Docker 命令..."
                        className={styles.input}
                        rows={1}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button className={styles.sendButton} onClick={handleSend} disabled={isLoading}>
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
