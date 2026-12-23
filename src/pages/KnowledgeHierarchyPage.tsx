import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MetaRow, StatusLabel } from '../components/ui/MetaText';
import { PageContainer } from '../components/ui/PageContainer';
import { PageHeader } from '../components/ui/PageHeader';
import {
  getKnowledgeAncestors,
  getKnowledgeChildren,
  getKnowledgeNodeById,
  HIERARCHY_LABELS,
  HIERARCHY_ORDER,
  KNOWLEDGE_NODES,
} from '../data/hierarchy';
import { buildKnowledgeNodePath, ROUTES } from '../routes/routes';
import type { KnowledgeNode } from '../types/models';

function HierarchyTreeItem({
  node,
  activeId,
  depth = 0,
}: {
  node: KnowledgeNode;
  activeId: string;
  depth?: number;
}) {
  const children = getKnowledgeChildren(node.id);
  const [expanded, setExpanded] = useState(depth < 3 || activeId === node.id);
  const isActive = activeId === node.id;

  return (
    <div>
      <div
        className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs transition-colors ${
          isActive ? 'bg-[#F0FDFA] text-[#0F766E] font-semibold' : 'text-[#334155] hover:bg-[#F8FAFC]'
        }`}
        style={{ paddingLeft: `${Math.min(depth, 6) * 14 + 8}px` }}
      >
        {children.length > 0 ? (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? `Collapse ${node.title}` : `Expand ${node.title}`}
            className="p-0.5 text-[#64748B] hover:text-[#0B1F3A] cursor-pointer"
          >
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span className="w-4 shrink-0" />
        )}
        <Link to={buildKnowledgeNodePath(node.level, node.id)} className="truncate flex-1">
          {node.title}
        </Link>
      </div>
      {expanded && children.length > 0 && (
        <div>
          {children.map((child) => (
            <HierarchyTreeItem key={child.id} node={child} activeId={activeId} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function KnowledgeHierarchyPage() {
  const { nodeId } = useParams();
  const rootNode = KNOWLEDGE_NODES[0];
  const currentNode = (nodeId ? getKnowledgeNodeById(nodeId) : undefined) ?? rootNode;

  const ancestors = getKnowledgeAncestors(currentNode);
  const children = getKnowledgeChildren(currentNode.id);
  const relatedNodes = (currentNode.relatedIds ?? [])
    .map((id) => getKnowledgeNodeById(id))
    .filter((n): n is KnowledgeNode => Boolean(n));

  const breadcrumbItems = [
    { label: 'Home', to: ROUTES.home },
    { label: 'Knowledge Hierarchy', to: ROUTES.knowledge },
    ...ancestors.map((a) => ({
      label: a.title,
      to: buildKnowledgeNodePath(a.level, a.id),
    })),
    ...(nodeId ? [{ label: currentNode.title }] : []),
  ];

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="wide">
        <PageHeader
          breadcrumbs={breadcrumbItems}
          kicker="8-Level Scalable Taxonomy"
          title="Knowledge Hierarchy Explorer"
          description="Demonstrating the complete Domain → Department → Category → Topic → Subtopic → Concept → Lesson → Learning Activity navigation architecture with breadcrumbs and related-content links."
          showSearchLink
        />

        {/* Level Scale Strip */}
        <div className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-[#64748B]">
          {HIERARCHY_ORDER.map((lvl, idx) => (
            <span key={lvl} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true" className="text-[#CBD5E1]">→</span>}
              <span
                className={
                  currentNode.level === lvl
                    ? 'font-semibold text-[#0F766E]'
                    : 'text-[#64748B]'
                }
              >
                {HIERARCHY_LABELS[lvl]}
              </span>
            </span>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Expandable Tree Sidebar */}
          <aside className="lg:col-span-4">
            <Card padding="sm" className="lg:sticky lg:top-24">
              <p className="px-2 pb-2 mb-2 border-b border-[#E2E8F0] text-xs font-semibold text-[#0B1F3A]">
                Expandable Curriculum Tree (Demo)
              </p>
              <div className="space-y-0.5 max-h-[65vh] overflow-y-auto">
                <HierarchyTreeItem node={rootNode} activeId={currentNode.id} />
              </div>
            </Card>
          </aside>

          {/* Selected Node Detail */}
          <div className="lg:col-span-8 space-y-6">
            <Card padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <MetaRow
                  items={[
                    HIERARCHY_LABELS[currentNode.level],
                    currentNode.jurisdiction,
                    currentNode.difficulty,
                  ]}
                />
                <StatusLabel status={currentNode.status} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                {currentNode.title}
              </h2>
              <p className="mt-3 text-base text-[#334155] leading-relaxed">{currentNode.summary}</p>

              {currentNode.linkedRoute && (
                <div className="mt-6">
                  <ButtonLink to={currentNode.linkedRoute} variant="teal">
                    <span>Open Linked Resource / Activity</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              )}

              {/* Child Nodes */}
              {children.length > 0 && (
                <section className="mt-8 border-t border-[#E2E8F0] pt-6">
                  <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                    Child items inside this {HIERARCHY_LABELS[currentNode.level].toLowerCase()}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {children.map((child) => (
                      <Link
                        key={child.id}
                        to={buildKnowledgeNodePath(child.level, child.id)}
                        className="flex items-start justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#0F766E] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#0F766E]">
                            {HIERARCHY_LABELS[child.level]}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{child.title}</p>
                          <p className="mt-1 text-xs text-[#64748B] line-clamp-2">{child.summary}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8] mt-1" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Related Content Navigation */}
              {relatedNodes.length > 0 && (
                <section className="mt-8 border-t border-[#E2E8F0] pt-6">
                  <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">Related nodes</h3>
                  <div className="flex flex-wrap gap-2">
                    {relatedNodes.map((rel) => (
                      <Link
                        key={rel.id}
                        to={buildKnowledgeNodePath(rel.level, rel.id)}
                        className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
                      >
                        {rel.title} · {HIERARCHY_LABELS[rel.level]}
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </Card>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
