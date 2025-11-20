// Service Google Sheets API

import { google } from 'googleapis';

/**
 * Obtient un client OAuth2 configuré
 */
export function getOAuth2Client(
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
) {
  return new google.auth.OAuth2(
    googleClientId,
    googleClientSecret,
    redirectUri || 'http://localhost:3000/api/google-sheets/callback'
  );
}

/**
 * Génère l'URL d'autorisation OAuth
 */
export function getAuthUrl(
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): string {
  const oauth2Client = getOAuth2Client(googleClientId, googleClientSecret, redirectUri);
  
  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: [
      'https://www.googleapis.com/auth/spreadsheets.readonly',
      'https://www.googleapis.com/auth/spreadsheets',
    ],
    prompt: 'consent',
  });
}

/**
 * Échange le code d'autorisation contre des tokens
 */
export async function getTokensFromCode(
  code: string,
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): Promise<{
  access_token: string;
  refresh_token: string;
  expiry_date?: number;
}> {
  const oauth2Client = getOAuth2Client(googleClientId, googleClientSecret, redirectUri);
  const { tokens } = await oauth2Client.getToken(code);
  
  return {
    access_token: tokens.access_token || '',
    refresh_token: tokens.refresh_token || '',
    expiry_date: tokens.expiry_date ?? undefined,
  };
}

/**
 * Rafraîchit un access token
 */
export async function refreshAccessToken(
  refreshToken: string,
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): Promise<string> {
  const oauth2Client = getOAuth2Client(googleClientId, googleClientSecret, redirectUri);
  oauth2Client.setCredentials({ refresh_token: refreshToken });
  
  const { credentials } = await oauth2Client.refreshAccessToken();
  return credentials.access_token || '';
}

/**
 * Lit les données d'une feuille Google Sheets
 */
export async function readSheetData(
  accessToken: string,
  spreadsheetId: string,
  range: string,
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): Promise<any[][]> {
  const oauth2Client = getOAuth2Client(googleClientId, googleClientSecret, redirectUri);
  oauth2Client.setCredentials({ access_token: accessToken });
  
  const sheets = google.sheets({ version: 'v4', auth: oauth2Client });
  
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range,
  });
  
  return response.data.values || [];
}

/**
 * Écrit des données dans une feuille Google Sheets
 */
export async function writeSheetData(
  accessToken: string,
  spreadsheetId: string,
  range: string,
  values: any[][],
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): Promise<void> {
  const oauth2Client = getOAuth2Client(googleClientId, googleClientSecret, redirectUri);
  oauth2Client.setCredentials({ access_token: accessToken });
  
  const sheets = google.sheets({ version: 'v4', auth: oauth2Client });
  
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: 'RAW',
    requestBody: {
      values,
    },
  });
}

/**
 * Synchronise les leads vers Google Sheets
 */
export async function syncLeadsToSheets(
  accessToken: string,
  spreadsheetId: string,
  leads: Array<{
    name?: string;
    email?: string;
    phone?: string;
    source_channel: string;
    status: string;
    created_at: number;
  }>,
  googleClientId: string,
  googleClientSecret: string,
  redirectUri?: string
): Promise<void> {
  // Prépare les données
  const headers = ['Nom', 'Email', 'Téléphone', 'Canal', 'Statut', 'Date'];
  const rows = leads.map(lead => [
    lead.name || '',
    lead.email || '',
    lead.phone || '',
    lead.source_channel,
    lead.status,
    new Date(lead.created_at * 1000).toLocaleDateString('fr-FR'),
  ]);
  
  // Écrit les headers si la feuille est vide
  const existingData = await readSheetData(accessToken, spreadsheetId, 'A1:F1', googleClientId, googleClientSecret, redirectUri);
  if (!existingData || existingData.length === 0) {
    await writeSheetData(accessToken, spreadsheetId, 'A1:F1', [headers], googleClientId, googleClientSecret, redirectUri);
  }
  
  // Ajoute les nouvelles lignes
  if (rows.length > 0) {
    const lastRow = existingData ? existingData.length + 1 : 2;
    const range = `A${lastRow}:F${lastRow + rows.length - 1}`;
    await writeSheetData(accessToken, spreadsheetId, range, rows, googleClientId, googleClientSecret, redirectUri);
  }
}

