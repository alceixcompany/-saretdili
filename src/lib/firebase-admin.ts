import { applicationDefault, cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app';

export function getFirebaseAdminApp() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error('Firebase project is not configured');

  const name = `server-${projectId}`;
  const existing = getApps().find((app) => app.name === name);
  if (existing) return existing;

  const secret = process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON;
  if (!secret) return initializeApp({ projectId, credential: applicationDefault() }, name);

  const account = JSON.parse(secret) as ServiceAccount & { project_id?: string };
  if ((account.projectId ?? account.project_id) !== projectId) {
    throw new Error('Firebase service account does not match the application project');
  }
  return initializeApp({ projectId, credential: cert(account) }, name);
}
