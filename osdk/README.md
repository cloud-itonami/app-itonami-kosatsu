<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kosatsu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kosatsu-v1`
- **Display Name**: Kosatsu Sanctions Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kosatsuSanctionsObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kosatsuSanctionsObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DesignationNotice` (PK: `entityId`) — A formal sanctions or crime designation event issued by an asserting authority, preserving the original notice text and provenance.
- `SubjectEntity` (PK: `entityId`) — An entity (person, organization, or vessel) that is the target of one or more designations or delistings.
- `DelistingEvent` (PK: `entityId`) — An event recording the removal or expiration of a prior designation from the sanctions registry.
- `AssertingAuthority` (PK: `entityId`) — A governmental or intergovernmental body that asserts authority over designations and delistings.
- `CompetingClaimView` (PK: `entityId`) — A materialized view exposing disagreement between authorities on the status of a subject entity, never issuing a verdict or score.
- `NetworkPost` (PK: `entityId`) — A social or open-source network post that references a subject entity or designation, ingested for contextual signal.
