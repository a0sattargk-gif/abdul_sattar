import { resolveMx } from "node:dns/promises";

export interface EmailVerificationResult {
  valid: boolean;
  reason?:
    | "syntax"
    | "reserved-domain"
    | "typo"
    | "disposable"
    | "no-mx"
    | "dns-error";
  error?: string;
}

const RESERVED_OR_FAKE_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "test.org",
  "test.net",
  "invalid.com",
  "fake.com",
  "fakeemail.com",
  "noemail.com",
  "localhost",
  "localhost.localdomain",
]);

const RESERVED_TLDS = [".local", ".test", ".invalid", ".example", ".localhost"];

const COMMON_DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.om": "gmail.com",
  "gmaill.com": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yhoo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outllok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "icloud.con": "icloud.com",
  "icoud.com": "icloud.com",
  "protonmial.com": "protonmail.com",
};

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "20minutemail.com",
  "anonbox.net",
  "burnermail.io",
  "dispostable.com",
  "dropmail.me",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.net",
  "guerrillamail.org",
  "harakirimail.com",
  "inboxbear.com",
  "incognitomail.org",
  "jetable.org",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailinator.net",
  "mailinator.org",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "sharklasers.com",
  "spam4.me",
  "spamgourmet.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.de",
  "trashmail.net",
  "wegwerfmail.de",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("DNS_TIMEOUT"));
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

/**
 * Verifies an email address on the server by checking:
 * 1. Reserved/fake domains and TLDs
 * 2. Common provider domain typos
 * 3. Disposable/temporary burner domains
 * 4. Active DNS MX mail server records
 */
export async function verifyEmailAddressServer(
  email: string,
): Promise<EmailVerificationResult> {
  const normalized = email.trim().toLowerCase();
  const atIndex = normalized.lastIndexOf("@");

  if (atIndex <= 0 || atIndex === normalized.length - 1) {
    return {
      valid: false,
      reason: "syntax",
      error: "Please enter a valid email address.",
    };
  }

  const domain = normalized.slice(atIndex + 1);

  if (
    RESERVED_OR_FAKE_DOMAINS.has(domain) ||
    RESERVED_TLDS.some((tld) => domain.endsWith(tld))
  ) {
    return {
      valid: false,
      reason: "reserved-domain",
      error:
        "Please enter your real work or personal email address rather than a test domain.",
    };
  }

  const suggestedDomain = COMMON_DOMAIN_TYPOS[domain];
  if (suggestedDomain) {
    return {
      valid: false,
      reason: "typo",
      error: `Did you mean @${suggestedDomain}? Please check your email domain.`,
    };
  }

  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    return {
      valid: false,
      reason: "disposable",
      error:
        "Disposable or temporary email addresses are not accepted. Please use a real email account.",
    };
  }

  try {
    const mxRecords = await withTimeout(resolveMx(domain), 3500);
    const hasValidMx =
      Array.isArray(mxRecords) &&
      mxRecords.some(
        (record) =>
          typeof record.exchange === "string" && record.exchange.trim().length > 0,
      );

    if (!hasValidMx) {
      return {
        valid: false,
        reason: "no-mx",
        error:
          "This email domain does not have active mail servers configured to receive replies.",
      };
    }

    return { valid: true };
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";

    if (code === "ENOTFOUND" || code === "ENODATA" || code === "NXDOMAIN") {
      return {
        valid: false,
        reason: "no-mx",
        error:
          "This email domain could not be found or cannot receive email. Please use a real email address.",
      };
    }

    // Do not falsely reject legitimate senders on transient DNS timeouts/offline dev environments
    if (
      error instanceof Error &&
      error.message === "DNS_TIMEOUT"
    ) {
      return { valid: true };
    }

    return { valid: true };
  }
}
