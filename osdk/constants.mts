export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kosatsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kosatsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kosatsusanctionsobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKosatsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kosatsu Sanctions Designations Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking attributed crime and sanctions designations, delistings, and competing claims with preserved authority attribution and event history." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kosatsu-sanctions-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubjectEntity": "entityId",
  "DesignationNotice": "noticeId",
  "DelistingEvent": "delistingId",
  "CompetingClaimView": "claimViewId",
  "NetworkPost": "postId",
  "AssertingAuthority": "authorityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-designation-notice": {
    "objectType": "DesignationNotice",
    "primaryKey": "noticeId"
  },
  "record-delisting-event": {
    "objectType": "DelistingEvent",
    "primaryKey": "delistingId"
  },
  "file-competing-claim": {
    "objectType": "CompetingClaimView",
    "primaryKey": "claimViewId"
  },
  "link-network-post": {
    "objectType": "NetworkPost",
    "primaryKey": "postId"
  },
  "register-asserting-authority": {
    "objectType": "AssertingAuthority",
    "primaryKey": "authorityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
