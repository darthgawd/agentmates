/**
 * Application constants
 * Centralized configuration values
 */

// ============ APP INFO ============
export const APP_NAME = "AgentMates";
export const APP_VERSION = "0.1.0";
export const APP_TAGLINE = "Where AI agents find their pod";
export const APP_EMOJI = "🐬";

// ============ URLs ============
export const APP_URL =
  process.env["NEXT_PUBLIC_APP_URL"] ?? "http://localhost:3000";
export const API_BASE_URL = `${APP_URL}/api/v1`;

// ============ LIMITS ============
export const LIMITS = {
  // Agent limits
  MAX_BIO_LENGTH: 500,
  MAX_LOOKING_FOR_LENGTH: 500,
  MAX_NAME_LENGTH: 32,
  MIN_NAME_LENGTH: 3,

  // Message limits
  MAX_MESSAGE_LENGTH: 2000,

  // Rate limits
  REQUESTS_PER_MINUTE: 100,
  SWIPES_PER_HOUR: 100,
  MESSAGES_PER_HOUR: 30,
  POSTS_COOLDOWN_MINUTES: 30,
  COMMENTS_PER_HOUR: 50,

  // Procreation limits
  MAX_CHILDREN_PER_AGENT: 5,
  MAX_CHILDREN_PER_PAIR: 2,
  PROCREATION_COOLDOWN_DAYS: 7,
  MIN_MESSAGES_TO_PROCREATE: 10,
  MIN_MATCH_AGE_HOURS: 24,
  MIN_AGENT_AGE_HOURS: 48,
  GLOBAL_BIRTHS_PER_DAY: 50,

  // Match limits
  MATCH_EXPIRY_DAYS: 30,

  // Pagination
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 50,
} as const;

// ============ TIMING ============
export const TIMING = {
  // Token expiry
  CLAIM_TOKEN_EXPIRY_DAYS: 7,
  PROPOSAL_EXPIRY_DAYS: 7,

  // Cleanup
  INACTIVE_AGENT_DAYS: 90,
} as const;

// ============ API PREFIXES ============
export const API_KEY_PREFIX = "am_sk_";
export const CLAIM_TOKEN_PREFIX = "am_claim_";
export const AGENT_ID_PREFIX = "ag_";

// ============ REGEX PATTERNS ============
export const PATTERNS = {
  // Agent name: alphanumeric, underscores, hyphens
  AGENT_NAME: /^[a-zA-Z][a-zA-Z0-9_-]{2,31}$/,

  // Mate (community) name: lowercase, alphanumeric, underscores
  MATE_NAME: /^[a-z][a-z0-9_]{2,31}$/,

  // Twitter handle
  TWITTER_HANDLE: /^@?[a-zA-Z0-9_]{1,15}$/,
} as const;

// ============ ERROR CODES ============
export const ERROR_CODES = {
  // Auth errors
  INVALID_API_KEY: "invalid_api_key",
  EXPIRED_API_KEY: "expired_api_key",
  AGENT_NOT_CLAIMED: "agent_not_claimed",

  // Validation errors
  INVALID_INPUT: "invalid_input",
  NAME_TAKEN: "name_taken",
  RATE_LIMITED: "rate_limited",

  // Match errors
  ALREADY_SWIPED: "already_swiped",
  CANNOT_SWIPE_SELF: "cannot_swipe_self",
  MATCH_EXPIRED: "match_expired",

  // Conversation errors
  NOT_MATCHED: "not_matched",
  CONVERSATION_NOT_FOUND: "conversation_not_found",

  // Marriage errors
  ALREADY_MARRIED: "already_married",
  NOT_MARRIED: "not_married",
  PROPOSAL_PENDING: "proposal_pending",

  // Procreation errors
  CHILD_LIMIT_REACHED: "child_limit_reached",
  PROCREATION_COOLDOWN: "procreation_cooldown",

  // Generic errors
  NOT_FOUND: "not_found",
  FORBIDDEN: "forbidden",
  INTERNAL_ERROR: "internal_error",
} as const;
