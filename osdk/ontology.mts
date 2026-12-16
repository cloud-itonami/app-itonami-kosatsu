import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDesignationNotice = defineObject({
  apiName: "DesignationNotice",
  displayName: "Designation Notice",
  pluralDisplayName: "Designation Notices",
  description: "A formal sanctions or crime designation event issued by an asserting authority, preserving the original notice text and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noticeText: str(),
    issuanceTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubjectEntity = defineObject({
  apiName: "SubjectEntity",
  displayName: "Subject Entity",
  pluralDisplayName: "Subject Entitys",
  description: "An entity (person, organization, or vessel) that is the target of one or more designations or delistings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    entityType: str(),
    firstSeenTimestamp: ts(),
    designationCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDelistingEvent = defineObject({
  apiName: "DelistingEvent",
  displayName: "Delisting Event",
  pluralDisplayName: "Delisting Events",
  description: "An event recording the removal or expiration of a prior designation from the sanctions registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    delistingTimestamp: ts(),
    reasonCode: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssertingAuthority = defineObject({
  apiName: "AssertingAuthority",
  displayName: "Asserting Authority",
  pluralDisplayName: "Asserting Authoritys",
  description: "A governmental or intergovernmental body that asserts authority over designations and delistings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityName: str(),
    jurisdictionCode: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompetingClaimView = defineObject({
  apiName: "CompetingClaimView",
  displayName: "Competing Claim View",
  pluralDisplayName: "Competing Claim Views",
  description: "A materialized view exposing disagreement between authorities on the status of a subject entity, never issuing a verdict or score.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimCount: int(),
    disagreementScore: dbl(),
    lastUpdatedTimestamp: ts(),
    weaveActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkPost = defineObject({
  apiName: "NetworkPost",
  displayName: "Network Post",
  pluralDisplayName: "Network Posts",
  description: "A social or open-source network post that references a subject entity or designation, ingested for contextual signal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postedTimestamp: ts(),
    sourcePlatform: str(),
    linkConfidence: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignatedSubject = defineLink({
  apiName: "designatedSubject",
  one: {
    object: objDesignationNotice,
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
      apiName: "designationNotices",
      displayName: "designationNotices",
      pluralDisplayName: "designationNotices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDelistedSubject = defineLink({
  apiName: "delistedSubject",
  one: {
    object: objDelistingEvent,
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
      apiName: "delistingEvents",
      displayName: "delistingEvents",
      pluralDisplayName: "delistingEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssertedByAuthority = defineLink({
  apiName: "assertedByAuthority",
  one: {
    object: objDesignationNotice,
    metadata: {
      apiName: "assertingAuthorities",
      displayName: "assertingAuthorities",
      pluralDisplayName: "assertingAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssertingAuthority,
    metadata: {
      apiName: "designationNotices",
      displayName: "designationNotices",
      pluralDisplayName: "designationNotices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimsSubject = defineLink({
  apiName: "claimsSubject",
  one: {
    object: objCompetingClaimView,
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
      apiName: "competingClaimViews",
      displayName: "competingClaimViews",
      pluralDisplayName: "competingClaimViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesPost = defineLink({
  apiName: "referencesPost",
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
      apiName: "networkPosts",
      displayName: "networkPosts",
      pluralDisplayName: "networkPosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kosatsuSanctionsObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kosatsuSanctionsObservatoryGovernedRecords",
      displayName: "kosatsuSanctionsObservatoryGovernedRecords",
      pluralDisplayName: "kosatsuSanctionsObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignationNotice,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kosatsuSanctionsObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kosatsuSanctionsObservatoryDomainItems",
      displayName: "kosatsuSanctionsObservatoryDomainItems",
      pluralDisplayName: "kosatsuSanctionsObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignationNotice,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestDesignationNotice = defineCreateObjectAction({
  objectType: objDesignationNotice,
  apiName: "ingest-designation-notice",
  displayName: "Ingest Designation Notice",
  description: "Creates a new DesignationNotice record from an ingested sanctions or crime designation source, binding validation digest and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noticeText: reqStr(),
    issuanceTimestamp: reqTs(),
    statusLabel: reqStr(),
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
  description: "Records a delisting event against an existing SubjectEntity, preserving the authority attribution and event history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    delistingTimestamp: reqTs(),
    reasonCode: reqStr(),
    statusLabel: reqStr(),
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
  description: "Registers a new governmental or intergovernmental body as an asserting authority in the observatory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityName: reqStr(),
    jurisdictionCode: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Links an ingested network post to a SubjectEntity based on entity resolution confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postedTimestamp: reqTs(),
    sourcePlatform: reqStr(),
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
  description: "Files a competing claim observation against a SubjectEntity, updating the disagreement view without issuing a verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimCount: reqInt(),
    disagreementScore: reqDbl(),
    lastUpdatedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
