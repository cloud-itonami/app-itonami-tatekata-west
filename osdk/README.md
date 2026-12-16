<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tatekata-west — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tatekata-west-v1`
- **Display Name**: Tatekata West Construction Orchestration
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tatekataWestConstructionOrchestrationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tatekataWestConstructionOrchestrationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConstructionPhaseRecord` (PK: `entityId`) — Tracks a single construction phase (foundation excavation, structural assembly, MEP installation, commissioning, finishing handoff) through its state machine lifecycle.
- `ConstructionProgressRecord` (PK: `entityId`) — Aggregated progress rollup across all construction phases, refreshed by the refreshProgressRollup action.
- `MaterialAttestation` (PK: `entityId`) — Sourcing audit record for construction materials, binding IPFS-pinned evidence and member-held key signatures.
- `SafetyIncidentReport` (PK: `entityId`) — Record of a safety incident logged during construction, triggering constitutional safety audit gates.
- `SettlementRecord` (PK: `entityId`) — Financial settlement record for a construction phase, gated by Murakumo-only inference and consent-bound outward actions.
- `SiteAttestation` (PK: `entityId`) — Site-level attestation binding open firmware, multi-robot witness quorum, and constitutional gate compliance.
