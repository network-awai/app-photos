// Repository-management ontology for network-awai/app-shashin, kept apart from
// the user ontology (ontology.mts) so the user ontology only describes user
// data. Compiled to repo-meta.ontology.json under the "repometa" namespace; not
// part of the generated user SDK.
import { defineObject } from "@osdk/maker";
import { bool, str, ts } from "./maker-helpers.mts";

export const objPermissionGrant = defineObject({
  apiName: "PermissionGrant",
  displayName: "Permission Grant",
  pluralDisplayName: "Permission Grants",
  description: "App capability record: a metadata permission grant, tracking who was given access to image/metadata capabilities and under what scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  properties: {
    entityId: str(),
    grantedTo: str(),
    grantedAt: ts(),
    isEgressPermitted: bool(),
    scopePath: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});
