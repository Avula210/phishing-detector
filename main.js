const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const axios = require('axios');

let mainWindow;
let popupWindow;

const VT_API_KEY = 'YOUR_API_KEY'; // Replace with your real key

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html'); // Full Safe Web Viewer
}

function createPopupWindow() {
  if (popupWindow) {
    popupWindow.focus();
    return;
  }

  popupWindow = new BrowserWindow({
    width: 500,
    height: 400,
    title: "Phishing Detector",
    parent: mainWindow,
    modal: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  popupWindow.loadFile('index.html');

  popupWindow.on('closed', () => {
    popupWindow = null;
  });
}

// Handle request from renderer to open popup
ipcMain.on('open-popup', () => {
  createPopupWindow();
});

// VirusTotal handler
ipcMain.handle('check-url', async (event, url) => {
  try {
    const submitResponse = await axios.post('https://www.virustotal.com/api/v3/urls', `url=${url}`, {
      headers: {
        'x-apikey': VT_API_KEY,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    await new Promise(resolve => setTimeout(resolve, 3000));

    const encoded = Buffer.from(url).toString('base64').replace(/=+$/, '');
    const result = await axios.get(`https://www.virustotal.com/api/v3/urls/${encoded}`, {
      headers: {
        'x-apikey': VT_API_KEY
      }
    });

    return result.data;
  } catch (error) {
    console.error("VirusTotal API error:", error.message);
    return { error: true };
  }
});

app.whenReady().then(createMainWindow);
