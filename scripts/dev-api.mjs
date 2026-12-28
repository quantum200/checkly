import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { POST, OPTIONS } from '../api/parse-receipt.mjs';

const loadLocalEnv = () => {
    const envPath = path.resolve(process.cwd(), '.env');
    if (!fs.existsSync(envPath)) {
        return;
    }
    const content = fs.readFileSync(envPath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) {
            continue;
        }
        const eqIndex = trimmed.indexOf('=');
        if (eqIndex <= 0) {
            continue;
        }
        const key = trimmed.slice(0, eqIndex).trim();
        const value = trimmed.slice(eqIndex + 1).trim();
        if (key && process.env[key] === undefined) {
            process.env[key] = value;
        }
    }
};

loadLocalEnv();

const PORT = Number(process.env.API_PORT || 3001);

const readBody = (req) => {
    return new Promise((resolve, reject) => {
        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        req.on('error', reject);
    });
};

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://localhost:${PORT}`);

    if (url.pathname !== '/api/parse-receipt') {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
        return;
    }

    try {
        let webResponse;
        if (req.method === 'OPTIONS') {
            webResponse = await OPTIONS();
        } else if (req.method === 'POST') {
            const rawBody = await readBody(req);
            const webRequest = new Request(url.toString(), {
                method: 'POST',
                headers: req.headers,
                body: rawBody,
            });
            webResponse = await POST(webRequest);
        } else {
            res.writeHead(405, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Method Not Allowed' }));
            return;
        }

        const headersObj = {};
        webResponse.headers.forEach((value, key) => {
            headersObj[key] = value;
        });
        const responseText = await webResponse.text();
        res.writeHead(webResponse.status, headersObj);
        res.end(responseText);
    } catch (error) {
        console.error('Local API dev server error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
});

const getLocalIpv4 = () => {
    const interfaces = os.networkInterfaces();
    for (const list of Object.values(interfaces)) {
        for (const item of list || []) {
            if (item.family === 'IPv4' && !item.internal) {
                return item.address;
            }
        }
    }
    return null;
};

server.listen(PORT, '0.0.0.0', () => {
    const lanIp = getLocalIpv4();
    console.log(`Checkly local API ready at http://localhost:${PORT}/api/parse-receipt`);
    if (lanIp) {
        console.log(`LAN API for iPhone (same Wi-Fi): http://${lanIp}:${PORT}/api/parse-receipt`);
    }
});
