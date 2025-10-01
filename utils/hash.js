import { randomBytes, createHmac } from 'crypto';


export function hashPasswordWithSalt(password, userSalt = undefined) {
     // Salt + hash password
     //userSalt is optional, if not provided, a new salt will be generated
    const salt = userSalt ?? randomBytes(256).toString('hex'); // 32 bytes is enough
    const hashedPassword = createHmac('sha256', salt)
    .update(password)
    .digest('hex');

    return { salt, password: hashedPassword };

}