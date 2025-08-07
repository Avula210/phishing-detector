const { app, BrowserWindow } = require('electron');
const axios = require('axios');

const SAFE_BROWSING_API_KEY = 'AIzaSyBE69oZUGMgTwIg8XZZgsYRBJgMEhqeoFE';  // Replace with your actual API key

let mainWindow;

async function checkPhishing(url) {
    const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${SAFE_BROWSING_API_KEY}`;
    const requestBody = {
        client: { clientId: 'your-app-id', clientVersion: '1.0.0' },
        threatInfo: {
            threatTypes: ['MALWARE', 'PHISHING'],
            platformTypes: ['WINDOWS'],
            threatEntryTypes: ['URL'],
            threatEntries: [{ url }]
        }
    };

    try {
        const response = await axios.post(endpoint, requestBody);
        return response.data && response.data.matches && response.data.matches.length > 0;
    } catch (error) {
        console.error('Error checking URL:', error);
        return false;
    }
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    mainWindow.loadURL('https://example.com');

    mainWindow.webContents.on('did-finish-load', async () => {
        const url = mainWindow.webContents.getURL();
        const isPhishing = await checkPhishing(url);

        if (isPhishing) {
            mainWindow.loadURL(`file://${__dirname}/phishing_warning.html`);
        }
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
