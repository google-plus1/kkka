const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());

// Bus status opslag
let busState = {
    line: '54',
    stopIndex: -1,
    plannedStart: null,
    actualStart: null,
    stops: []       // wordt vanuit het dashboard gevuld
};

let lastCommand = null;

// API: huidige status ophalen (voor dashboard en passagiersscherm)
app.get('/api/state', (req, res) => {
    res.json(busState);
});

// API: status updaten (vanuit dashboard)
app.post('/api/state', (req, res) => {
    const { line, stopIndex, plannedStart, actualStart, stops } = req.body;
    if (line !== undefined) busState.line = line;
    if (stopIndex !== undefined) busState.stopIndex = stopIndex;
    if (plannedStart !== undefined) busState.plannedStart = plannedStart;
    if (actualStart !== undefined) busState.actualStart = actualStart;
    if (stops !== undefined) busState.stops = stops;
    res.json({ success: true });
});

// API: commando's (voor Roblox, optioneel)
app.post('/api/command', (req, res) => {
    lastCommand = req.body.command;
    res.json({ success: true });
});
app.get('/api/command', (req, res) => {
    res.json({ command: lastCommand });
    lastCommand = null;
});

// Statische bestanden: ovboard.html
app.use(express.static(path.join(__dirname, 'public')));

// Dashboard als hoofdpagina
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Passagiersscherm aparte route
app.get('/ovboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'ovboard.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server draait op http://localhost:${PORT}`);
});