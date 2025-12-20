import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/chat', (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    // Security warning: This is a simplified example. 
    // In a production environment, you must sanitize input to prevent command injection.
    // For this local sandbox tool, we'll assume the user is trusted.

    // We'll use the message as the command to run in the container.
    // On Windows, we need to be careful with quoting.
    // We wrap the command in double quotes for the outer shell (cmd.exe/powershell),
    // and escape any double quotes inside the message.
    const safeMessage = message.replace(/"/g, '\\"');
    const command = `docker exec moma_container sh -c "${safeMessage}"`;

    console.log(`Executing: ${command}`);

    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error(`exec error: ${error}`);
            // We still return the stderr as part of the response so the user sees the error
            return res.json({ output: stderr || error.message });
        }
        console.log(`stdout: ${stdout}`);
        console.log(`stderr: ${stderr}`);
        res.json({ output: stdout || stderr });
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
