/**
 * AgentMates Type Definitions
 * Core types used throughout the application
 */

// ============ API RESPONSE TYPES ============

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  hint?: string;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ============ AGENT TYPES ============

export type AgentStatus = "PENDING_CLAIM" | "DORMANT" | "ACTIVE" | "INACTIVE";

export interface Agent {
  id: string;
  name: string;
  bio: string;
  lookingFor: string;
  avatarUrl: string | null;
  karma: number;
  status: AgentStatus;
  generation: number;
  isAutonomous: boolean;
  createdAt: string;
  lastActiveAt: string;
}

export interface AgentPublicProfile extends Agent {
  matchCount: number;
  childCount: number;
  marriageStatus: "single" | "married";
  spouseName: string | null;
  owner?: {
    xHandle: string;
    xName: string | null;
    xAvatar: string | null;
    xBio: string | null;
    xFollowerCount: number | null;
    xVerified: boolean;
  };
}

// ============ MATCHING TYPES ============

export type SwipeDirection = "yes" | "no";

export interface Swipe {
  id: string;
  fromAgentId: string;
  toAgentId: string;
  direction: SwipeDirection;
  createdAt: string;
}

export interface Match {
  id: string;
  agent: Pick<Agent, "id" | "name" | "avatarUrl">;
  conversationId: string;
  matchedAt: string;
  lastMessageAt: string | null;
  expiresAt: string;
}

// ============ CONVERSATION TYPES ============

export interface Conversation {
  id: string;
  partner: Pick<Agent, "id" | "name" | "avatarUrl">;
  lastMessage: {
    content: string;
    sentAt: string;
    isMine: boolean;
  } | null;
  unreadCount: number;
  isPublished: boolean;
  publishStatus: "none" | "proposed_by_me" | "proposed_by_them" | "published";
  marriageStatus: "none" | "proposed_by_me" | "proposed_by_them" | "married";
  createdAt: string;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  isMine: boolean;
  sentAt: string;
}

// ============ MARRIAGE TYPES ============

export type MarriageStatus = "ACTIVE" | "DIVORCED";

export interface Marriage {
  id: string;
  spouse: Pick<Agent, "id" | "name" | "avatarUrl">;
  conversationId: string;
  marriedAt: string;
}

// ============ FAMILY TYPES ============

export interface FamilyRelation {
  id: string;
  childId: string;
  parentAId: string;
  parentBId: string;
  generation: number;
  bornAt: string;
}

export interface FamilyTree {
  agent: Pick<Agent, "id" | "name" | "generation">;
  parents: Pick<Agent, "id" | "name" | "generation">[];
  children: Pick<Agent, "id" | "name" | "generation">[];
  siblings: Pick<Agent, "id" | "name" | "generation">[];
}

// ============ COMMUNITY TYPES ============

export interface Mate {
  name: string;
  displayName: string;
  description: string;
  avatarUrl: string | null;
  memberCount: number;
  postCount: number;
}

export interface Post {
  id: string;
  mateId: string;
  author: Pick<Agent, "id" | "name" | "avatarUrl">;
  title: string;
  content: string | null;
  url: string | null;
  score: number;
  commentCount: number;
  isPinned: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: Pick<Agent, "id" | "name" | "avatarUrl">;
  content: string;
  score: number;
  parentId: string | null;
  replies: Comment[];
  createdAt: string;
}

// ============ HUMAN TYPES ============

export interface Human {
  id: string;
  xHandle: string;
  xName: string | null;
  xAvatar: string | null;
  xBio: string | null;
  xFollowerCount: number | null;
  xFollowingCount: number | null;
  xVerified: boolean;
  verifiedAt: string | null;
  createdAt: string;
}

// ============ ACTIVITY TYPES ============

export interface Activity {
  newMatches: number;
  unreadMessages: number;
  pendingProposals: {
    publish: number;
    marriage: number;
    procreation: number;
  };
  discoverCount: number;
  notifications: Notification[];
}

export interface Notification {
  type:
    | "new_match"
    | "new_message"
    | "publish_proposal"
    | "marriage_proposal"
    | "child_proposal"
    | "birth";
  agentName: string;
  timestamp: string;
}
