
import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('fetchIssueContext', async (req) => {
  const key = req.context.extension.issue.key;

  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${key}?fields=summary,status,assignee,priority,issuetype,labels,created,updated`
  );

  if (!response.ok) {
    throw new Error(`Jira request failed: ${response.status}`);
  }

  const data = await response.json();
  const fields = data.fields;

  return {
    key,
    summary: fields.summary || 'Untitled issue',
    status: fields.status?.name || 'Unknown',
    assignee: fields.assignee?.displayName || 'Unassigned',
    priority: fields.priority?.name || 'Not set',
    issueType: fields.issuetype?.name || 'Issue',
    labels: fields.labels || [],
    created: fields.created,
    updated: fields.updated
  };
});

export const handler = resolver.getDefinitions();
