import { applicationDefault, deleteApp, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const [projectId, email] = process.argv.slice(2);
if (!projectId || !email || process.argv.length !== 4) {
  console.error('Usage: node scripts/grant-admin-manager.mjs <firebase-project-id> <existing-user-email>');
  process.exit(1);
}

const app = initializeApp({ projectId, credential: applicationDefault() });
try {
  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const user = await auth.getUserByEmail(email.trim());
  if (user.disabled) throw new Error('The Firebase Authentication account is disabled.');

  const role = firestore.collection('admins').doc(user.uid);
  await firestore.runTransaction(async (transaction) => {
    const existing = await transaction.get(role);
    transaction.set(role, {
      email: user.email,
      displayName: user.displayName ?? existing.data()?.displayName ?? null,
      isAdmin: true,
      ...(!existing.exists && { createdAt: FieldValue.serverTimestamp() }),
    }, { merge: true });
  });
  await auth.setCustomUserClaims(user.uid, { ...user.customClaims, manageAdmins: true });
  console.log('Verified Firebase account granted administrator management access.');
} catch (error) {
  console.error('Unable to grant access:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await deleteApp(app);
}
