import jwt, { Secret, SignOptions } from "jsonwebtoken"
const jwt_secret = process.env.JWT_SECRET
function createToken(payload: object, expiresIn: SignOptions["expiresIn"]) {
  const secret: Secret = jwt_secret as Secret

  const options: SignOptions = { expiresIn };

  return jwt.sign(payload, secret, options);
}
export default createToken;