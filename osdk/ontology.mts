import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kosatsu under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSubjectEntity = defineObject({
  apiName: "SubjectEntity",
  displayName: "Subject Entity",
  pluralDisplayName: "Subject Entitys",
  description: "An entity subject to one or more sanctions designations or crime attributions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    entityType: str(),
    jurisdictionCode: str(),
    firstSeenTimestamp: ts(),
    postId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignationNotice = defineObject({
  apiName: "DesignationNotice",
  displayName: "Designation Notice",
  pluralDisplayName: "Designation Notices",
  description: "An official notice issuing a sanctions designation or crime attribution against a subject entity.",
  primaryKeyPropertyApiName: "noticeId",
  titlePropertyApiName: "noticeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noticeId: str(),
    issuingAuthority: str(),
    designationType: str(),
    legalBasis: str(),
    issuedTimestamp: ts(),
    isActive: bool(),
    entityId: str(),
    authorityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDelistingEvent = defineObject({
  apiName: "DelistingEvent",
  displayName: "Delisting Event",
  pluralDisplayName: "Delisting Events",
  description: "An event recording the removal or expiration of a prior designation.",
  primaryKeyPropertyApiName: "delistingId",
  titlePropertyApiName: "delistingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    delistingId: str(),
    reasonCode: str(),
    effectiveTimestamp: ts(),
    recordedBy: str(),
    noticeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompetingClaimView = defineObject({
  apiName: "CompetingClaimView",
  displayName: "Competing Claim View",
  pluralDisplayName: "Competing Claim Views",
  description: "A record of conflicting or overlapping claims about a subject entity's designation status.",
  primaryKeyPropertyApiName: "claimViewId",
  titlePropertyApiName: "claimViewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimViewId: str(),
    claimantAuthority: str(),
    claimPosition: str(),
    confidenceLevel: dbl(),
    filedTimestamp: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkPost = defineObject({
  apiName: "NetworkPost",
  displayName: "Network Post",
  pluralDisplayName: "Network Posts",
  description: "A social or network post referencing a subject entity or designation event.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    platformSource: str(),
    postContent: str(),
    postedTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssertingAuthority = defineObject({
  apiName: "AssertingAuthority",
  displayName: "Asserting Authority",
  pluralDisplayName: "Asserting Authoritys",
  description: "An authority that asserts jurisdiction or attribution over designations and claims.",
  primaryKeyPropertyApiName: "authorityId",
  titlePropertyApiName: "authorityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authorityId: str(),
    authorityName: str(),
    authorityType: str(),
    didIdentifier: str(),
    activeSinceTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubjectEntityDesignation = defineLink({
  apiName: "subjectEntityDesignation",
  one: {
    object: objSubjectEntity,
    metadata: {
      apiName: "designationNotices",
      displayName: "designationNotices",
      pluralDisplayName: "designationNotices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignationNotice,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignationDelisting = defineLink({
  apiName: "designationDelisting",
  one: {
    object: objDesignationNotice,
    metadata: {
      apiName: "delistingEvents",
      displayName: "delistingEvents",
      pluralDisplayName: "delistingEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelistingEvent,
    metadata: {
      apiName: "designationNotice",
      displayName: "designationNotice",
      pluralDisplayName: "designationNotice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noticeId",
});

export const linkSubjectEntityCompetingClaim = defineLink({
  apiName: "subjectEntityCompetingClaim",
  one: {
    object: objSubjectEntity,
    metadata: {
      apiName: "competingClaimViews",
      displayName: "competingClaimViews",
      pluralDisplayName: "competingClaimViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompetingClaimView,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkPostSubjectEntity = defineLink({
  apiName: "networkPostSubjectEntity",
  one: {
    object: objNetworkPost,
    metadata: {
      apiName: "subjectEntities",
      displayName: "subjectEntities",
      pluralDisplayName: "subjectEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubjectEntity,
    metadata: {
      apiName: "networkPost",
      displayName: "networkPost",
      pluralDisplayName: "networkPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkAssertingAuthorityDesignation = defineLink({
  apiName: "assertingAuthorityDesignation",
  one: {
    object: objAssertingAuthority,
    metadata: {
      apiName: "designationNotices",
      displayName: "designationNotices",
      pluralDisplayName: "designationNotices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignationNotice,
    metadata: {
      apiName: "assertingAuthority",
      displayName: "assertingAuthority",
      pluralDisplayName: "assertingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authorityId",
});

export const actionIngestDesignationNotice = defineCreateObjectAction({
  objectType: objDesignationNotice,
  apiName: "ingest-designation-notice",
  displayName: "Ingest Designation Notice",
  description: "Create or update a designation notice record from an external feed.",
  status: "active",
  parameterConfiguration: {
    noticeId: reqStr(),
    issuingAuthority: reqStr(),
    designationType: reqStr(),
    legalBasis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDelistingEvent = defineCreateObjectAction({
  objectType: objDelistingEvent,
  apiName: "record-delisting-event",
  displayName: "Record Delisting Event",
  description: "Log a delisting event against an existing designation notice.",
  status: "active",
  parameterConfiguration: {
    delistingId: reqStr(),
    reasonCode: reqStr(),
    effectiveTimestamp: reqTs(),
    recordedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCompetingClaim = defineCreateObjectAction({
  objectType: objCompetingClaimView,
  apiName: "file-competing-claim",
  displayName: "File Competing Claim",
  description: "Register a new competing claim view for a subject entity.",
  status: "active",
  parameterConfiguration: {
    claimViewId: reqStr(),
    claimantAuthority: reqStr(),
    claimPosition: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkNetworkPost = defineCreateObjectAction({
  objectType: objNetworkPost,
  apiName: "link-network-post",
  displayName: "Link Network Post",
  description: "Associate a network post with a subject entity or designation.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    platformSource: reqStr(),
    postContent: reqStr(),
    postedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssertingAuthority = defineCreateObjectAction({
  objectType: objAssertingAuthority,
  apiName: "register-asserting-authority",
  displayName: "Register Asserting Authority",
  description: "Create or update an asserting authority record with DID verification.",
  status: "active",
  parameterConfiguration: {
    authorityId: reqStr(),
    authorityName: reqStr(),
    authorityType: reqStr(),
    didIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
