import Cryptr from "cryptr";
import { getOptionalEnv } from "./env";

let cryptr: Cryptr | undefined;

const getCryptr = () => {
  if (cryptr) {
    return cryptr;
  }

  const encryptionKey = getOptionalEnv("ENCRYPTION_KEY");

  if (!encryptionKey) {
    throw new Error(
      "ENCRYPTION_KEY must be set before using credential encryption",
    );
  }

  cryptr = new Cryptr(encryptionKey);
  return cryptr;
};

export const encrypt = (text: string) => getCryptr().encrypt(text);
export const decrypt = (text: string) => getCryptr().decrypt(text);
