export interface Article {
  id?: string;
  title: string;
  slug?: string;
  author: string;
  credentials: string;
  field: string;
  date: string;
  abstract: string;
  content?: string;
  citations?: number;
  journalName?: string;
  featured?: boolean;
  keywords?: string[];
}

export const DEFAULT_COLLECTION_ID = '6a914c6762c32934aebd93b0';

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: 'fallback-1',
    title: 'Cyber Threat Dynamics and Critical Infrastructure Vulnerabilities in Developing Nations',
    author: 'Rebecca Akatue Ph.D',
    credentials: 'PhD, Cyber Security & Privacy',
    field: 'Cyber Security',
    date: 'March 2026',
    abstract:
      'This study examines emerging threat landscapes impacting critical national infrastructure and digital public health networks across West Africa. Evaluating threat actors, intrusion vectors, and policy containment mechanisms, this research establishes a risk mitigation matrix for defense and health systems.',
    content: `The rapid digitization of critical infrastructure and public health governance has introduced complex cyber threat vectors that transcend traditional defense boundaries.

Through empirical threat analysis and policy evaluations across national security institutions, this research traces the anatomy of advanced persistent threats (APTs) targeting sensitive data repositories and critical civic infrastructure. The intersection between information security, user privacy, and organizational resilience requires adaptive governance frameworks capable of preemptive mitigation.

Of particular significance is the convergence of cyber threats with public health information systems, where integrity breaches can precipitate systemic operational disruptions. Developing sovereign response capabilities, rigorous auditing protocols, and institutional privacy standards remains paramount.`,
    citations: 142,
    journalName: 'Journal of International Security & Privacy',
    featured: true,
    keywords: ['Cyber Security', 'Threat Analysis', 'Infrastructure Defense', 'Policy Frameworks'],
  },
  {
    id: 'fallback-2',
    title: 'Global Health Security: Surveillance Architectures and Emergency Response Protocols',
    author: 'Rebecca Akatue Ph.D',
    credentials: 'PhD, Global Security',
    field: 'Global Health Security',
    date: 'January 2026',
    abstract:
      'Analyzing multi-stakeholder health surveillance systems and rapid containment protocols. Investigating institutional coordination between peacekeeping forces, health practitioners, and international monitors during regional outbreaks.',
    content: `Global health security mandates an integrated approach uniting epidemiological surveillance with strategic threat assessment.

Analyzing over a decade of public health interventions and cross-border security coordination, this paper identifies critical latency bottlenecks in information dissemination and inter-agency coordination. Effective threat mitigation relies on robust data provenance, resilient telemetry channels, and localized practitioner enablement.`,
    citations: 98,
    journalName: 'Global Health Security Review',
    featured: false,
    keywords: ['Health Security', 'Surveillance', 'Epidemiology', 'Public Practice'],
  },
  {
    id: 'fallback-3',
    title: 'Privacy Threat Landscapes in Digital Public Health Ecosystems',
    author: 'Rebecca Akatue Ph.D',
    credentials: 'PhD, Cyber Security & Privacy',
    field: 'Privacy Threat Analysis',
    date: 'November 2025',
    abstract:
      'An empirical assessment of data confidentiality, privacy leakages, and algorithmic surveillance in digital clinical databases. Proposing enhanced cryptosystems and governance mandates.',
    content: `Patient privacy and biomedical dataset confidentiality represent pivotal tenets of modern healthcare digitalization.

This investigation explores unauthorized telemetry leakage, metadata re-identification risks, and policy mandates required to protect vulnerable populations. We present an actionable compliance framework harmonized with international data protection mandates.`,
    citations: 74,
    journalName: 'International Privacy & Security Studies',
    featured: false,
    keywords: ['Privacy Threats', 'Data Governance', 'Biomedical Data', 'Compliance'],
  },
];

function formatDate(dateStr?: string): string {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

/**
 * Server-side function to fetch articles from Webflow CMS v2 API
 */
export async function getWebflowArticles(): Promise<Article[]> {
  const collectionId = process.env.WEBFLOW_COLLECTION_ID || DEFAULT_COLLECTION_ID;
  const apiToken = process.env.WEBFLOW_API_TOKEN;

  if (!apiToken) {
    console.warn(
      '[Webflow] WEBFLOW_API_TOKEN is not defined in environment variables. Using fallback articles data.'
    );
    return FALLBACK_ARTICLES;
  }

  try {
    const res = await fetch(`https://api.webflow.com/v2/collections/${collectionId}/items`, {
      headers: {
        Authorization: `Bearer ${apiToken}`,
        Accept: 'application/json',
      },
      next: {
        revalidate: 60, // ISR cache revalidation every 60 seconds
      },
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error(`[Webflow API Error] Status ${res.status}:`, errorText);
      return FALLBACK_ARTICLES;
    }

    const data = await res.json();
    const items = data.items || [];

    if (!Array.isArray(items) || items.length === 0) {
      return FALLBACK_ARTICLES;
    }

    return items.map((item: any) => {
      const fd = item.fieldData || item;

      // Extract keywords from potential field variations
      const keywords: string[] = [];
      for (let i = 1; i <= 6; i++) {
        if (fd[`keyword-${i}`]) keywords.push(fd[`keyword-${i}`]);
        if (fd[`keyword_${i}`]) keywords.push(fd[`keyword_${i}`]);
      }
      if (Array.isArray(fd.keywords)) {
        keywords.push(...fd.keywords);
      }

      return {
        id: item.id || item._id,
        title: fd.name || fd.title || 'Untitled Article',
        slug: fd.slug || '',
        author: fd.author || 'Rebecca Akatue Ph.D',
        credentials: fd['author-credentials'] || fd.authorCredentials || fd.credentials || 'PhD',
        field: fd['research-field'] || fd.researchField || fd.field || 'Cyber Security',
        date: formatDate(fd['publication-date'] || fd.publicationDate || fd.date || fd.publishedOn),
        abstract: fd.abstract || fd.summary || '',
        content: fd.content || fd['post-body'] || fd.body || '',
        citations: Number(fd.citations) || 0,
        journalName: fd['journal-name'] || fd.journalName || fd.journal || '',
        featured: Boolean(fd.featured || fd.isFeatured),
        keywords: keywords.length > 0 ? keywords : ['Cyber Security', 'Research'],
      };
    });
  } catch (error) {
    console.error('[Webflow Fetch Error]:', error);
    return FALLBACK_ARTICLES;
  }
}
