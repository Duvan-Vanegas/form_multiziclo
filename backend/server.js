const express = require('express');
const cors = require('cors');
const { GoogleSpreadsheet } = require('google-spreadsheet');
const { JWT } = require('google-auth-library');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Ruta de estado para verificar que el servidor funciona en el navegador
app.get('/', (req, res) => {
  res.send('🚀 El backend de Multiziclo está funcionando correctamente. Esperando datos del formulario...');
});

// Configuración de Autenticación con Google
const SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file',
];

const jwt = new JWT({
  email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
  scopes: SCOPES,
});

const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, jwt);

app.post('/submit', async (req, res) => {
  const logFile = 'server.log';
  const log = (msg) => {
    const entry = `[${new Date().toISOString()}] ${msg}\n`;
    console.log(msg);
    fs.appendFileSync(logFile, entry);
  };

  try {
    log('--- Nueva Solicitud ---');
    log('Recibiendo datos: ' + JSON.stringify(req.body));
    
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0];
    
    const rowData = {
      timestamp: new Date().toLocaleString('es-CO'),
      ...req.body
    };

    // Intentamos cargar los encabezados; si falla (hoja vacía), los creamos
    try {
      await sheet.loadHeaderRow();
    } catch (e) {
      log('La hoja parece estar vacía o no tiene encabezados. Configurando...');
      const headers = Object.keys(rowData);
      await sheet.setHeaderRow(headers);
      log('Encabezados creados: ' + headers.join(', '));
    }
    
    await sheet.addRow(rowData);
    
    log('¡Éxito! Fila añadida correctamente.');
    res.status(200).json({ success: true, message: 'Datos guardados correctamente' });
  } catch (error) {
    log('ERROR DETALLADO: ' + error.stack);
    if (error.response) {
      log('RESPONSE DATA: ' + JSON.stringify(error.response.data));
    }
    res.status(500).json({ 
      success: false, 
      error: error.message,
      detail: error.response ? error.response.data : 'No additional details'
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend ejecutándose en http://localhost:${PORT}`);
});
