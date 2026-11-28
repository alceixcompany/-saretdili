import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { NextResponse } from 'next/server';
import { getFirebaseAdminApp } from '@/lib/firebase-admin';

export const runtime = 'nodejs';

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function codeOf(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error ? error.code : undefined;
}

export async function POST(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return fail('Tekrar giriş yapın.', 401);

  try {
    const app = getFirebaseAdminApp();
    const auth = getAuth(app);
    const admins = getFirestore(app).collection('admins');

    let manager;
    try {
      manager = await auth.verifyIdToken(token, true);
    } catch (error) {
      const code = codeOf(error);
      if (code === 'auth/argument-error' || code === 'auth/invalid-id-token' ||
          code === 'auth/id-token-expired' || code === 'auth/id-token-revoked' ||
          code === 'auth/user-disabled' || code === 'auth/user-not-found') {
        return fail('Tekrar giriş yapın.', 401);
      }
      throw error;
    }

    if (manager.manageAdmins !== true || (await admins.doc(manager.uid).get()).data()?.isAdmin !== true) {
      return fail('Yönetici hesabı oluşturma yetkiniz yok.', 403);
    }

    const input = await request.json().catch(() => null);
    const email = typeof input?.email === 'string' ? input.email.trim().toLowerCase() : '';
    const displayName = typeof input?.displayName === 'string' ? input.displayName.trim() : '';
    const password = typeof input?.password === 'string' ? input.password : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        !displayName || displayName.length > 100 || password.length < 12 || password.length > 128) {
      return fail('Geçerli bir e-posta, ad ve 12–128 karakterlik bir şifre girin.', 400);
    }

    // Keep the account disabled until its role exists. This does not change the caller's session.
    const user = await auth.createUser({ email, displayName, password, disabled: true });
    const role = admins.doc(user.uid);
    try {
      await role.create({ email, displayName, isAdmin: true, createdAt: FieldValue.serverTimestamp(), createdBy: manager.uid });
      await auth.updateUser(user.uid, { disabled: false });
    } catch (error) {
      // Remove the role first. If its removal fails, retain the auth record for operator recovery.
      try {
        await role.delete();
        await auth.deleteUser(user.uid);
      } catch (cleanupError) {
        console.error('Admin provisioning cleanup failed', { uid: user.uid, code: codeOf(cleanupError) });
      }
      throw error;
    }

    return NextResponse.json({ email }, { status: 201 });
  } catch (error) {
    switch (codeOf(error)) {
      case 'auth/email-already-exists':
        return fail('Bu e-posta zaten kayıtlı. Mevcut hesapla giriş yapın veya Firebase yöneticinize başvurun.', 409);
      case 'auth/invalid-email':
      case 'auth/invalid-password':
        return fail('E-posta veya şifre geçersiz.', 400);
      default:
        console.error('Admin provisioning failed', { code: codeOf(error) });
        return fail('Yönetici hesabı oluşturulamadı. Tekrar deneyin.', 500);
    }
  }
}
