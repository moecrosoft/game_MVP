import crypto from 'crypto';

export function signRunToken(payload: any, secret: string){
    const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
    const sig = crypto.createHmac('sha256',secret).update(body).digest('base64url')
    return `${body}.${sig}`;
}

export function verifyRunToken(token: string, secret: string){
    const [body,sig] = token.split('.');
    if (!body || !sig) return null;

    const expected = crypto
        .createHmac('sha256',secret)
        .update(body)
        .digest('base64url')
    
    if (expected !== sig) return null;

    return JSON.parse(Buffer.from(body, 'base64url').toString());
}