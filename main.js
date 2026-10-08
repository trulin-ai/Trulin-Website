/* ==========================================================================
   TRULIN PLATFORM JAVASCRIPT ENGINE
   Enterprise AI Decision Gate & Context Trust Platform
   ========================================================================== */

// --- 1. ENTERPRISE CONNECTORS DATA (50+ Live Integrations) ---
const ENTERPRISE_CONNECTORS = [
  // 1. Databases & Data Warehouses
  { id: "snowflake", name: "Snowflake", cat: "database", catLabel: "Database / Warehouse", icon: "❄️", desc: "Data cloud warehouse with native object tagging and dynamic masking policies.", scope: "Information schema, table metadata, row access policies & masking tags.", port: "443 (HTTPS)", status: "Active" },
  { id: "databricks", name: "Databricks Unity Catalog", cat: "database", catLabel: "Database / Warehouse", icon: "🧱", desc: "Unified governance layer for data, analytics and AI across clouds.", scope: "Unity Catalog schemas, volume lineage, table grants & model registries.", port: "443 (HTTPS)", status: "Active" },
  { id: "bigquery", name: "Google BigQuery", cat: "database", catLabel: "Database / Warehouse", icon: "📊", desc: "Enterprise serverless multi-cloud data warehouse.", scope: "Dataset ACLs, table schemas, policy tags & streaming buffer metrics.", port: "443 (HTTPS)", status: "Active" },
  { id: "redshift", name: "Amazon Redshift", cat: "database", catLabel: "Database / Warehouse", icon: "🔴", desc: "Fast, petabyte-scale cloud data warehouse.", scope: "Cluster catalog, user-defined functions, SVV views & audit logs.", port: "5439", status: "Active" },
  { id: "postgres", name: "PostgreSQL & pgvector", cat: "database", catLabel: "Database / Warehouse", icon: "🐘", desc: "Primary relational truth store with pgvector embeddings.", scope: "Verified claim tables, pgvector cosine indices, row security & WAL.", port: "5432", status: "Active" },
  { id: "mysql", name: "MySQL Enterprise", cat: "database", catLabel: "Database / Warehouse", icon: "🐬", desc: "Enterprise transactional relational database system.", scope: "Information schema, audit log plugin events & transaction logs.", port: "3306", status: "Active" },
  { id: "oracle", name: "Oracle Enterprise DB", cat: "database", catLabel: "Database / Warehouse", icon: "🏛️", desc: "Multi-model database management system for global enterprises.", scope: "Unified audit trail, data redaction policies & Virtual Private Database.", port: "1521", status: "Active" },
  { id: "clickhouse", name: "ClickHouse", cat: "database", catLabel: "Database / Warehouse", icon: "⚡", desc: "Column-oriented DBMS for real-time analytical reporting.", scope: "System tables, query log archives, mutation states & parts metrics.", port: "8123", status: "Active" },
  { id: "mongodb", name: "MongoDB Atlas", cat: "database", catLabel: "Database / Warehouse", icon: "🍃", desc: "Document database platform with distributed schema validation.", scope: "Collection JSON schemas, Atlas audit feeds & change streams.", port: "27017", status: "Active" },

  // 2. Storage & Lakehouses
  { id: "s3", name: "Amazon S3", cat: "storage", catLabel: "Storage & Lakehouse", icon: "🪣", desc: "Object storage service with KMS bucket encryption and lifecycle policies.", scope: "Bucket ACLs, Object Lock immutability & server access logs.", port: "443 (HTTPS)", status: "Active" },
  { id: "gcs", name: "Google Cloud Storage", cat: "storage", catLabel: "Storage & Lakehouse", icon: "☁️", desc: "Unified object storage with uniform bucket-level access.", scope: "Bucket IAM policies, CMEK encryption states & audit logs.", port: "443 (HTTPS)", status: "Active" },
  { id: "azure_blob", name: "Azure Blob Storage", cat: "storage", catLabel: "Storage & Lakehouse", icon: "🔷", desc: "Massively scalable object storage for cloud workloads.", scope: "Container ACLs, immutability policies & diagnostic metrics.", port: "443 (HTTPS)", status: "Active" },
  { id: "delta_lake", name: "Delta Lake", cat: "storage", catLabel: "Storage & Lakehouse", icon: "📐", desc: "Open-source storage layer that brings ACID transactions to data lakes.", scope: "Delta transaction logs, partition metadata & schema history.", port: "443 (HTTPS)", status: "Active" },
  { id: "iceberg", name: "Apache Iceberg", cat: "storage", catLabel: "Storage & Lakehouse", icon: "🧊", desc: "High-performance format for huge analytic tables.", scope: "Iceberg snapshot tree, manifest lists & table partition specs.", port: "443 (HTTPS)", status: "Active" },

  // 3. Streaming & Messaging
  { id: "kafka", name: "Apache Kafka", cat: "messaging", catLabel: "Streaming & Messaging", icon: "📨", desc: "Distributed event streaming platform for high-performance data pipelines.", scope: "Topic metadata, consumer group offsets & partition watermarks.", port: "9092", status: "Active" },
  { id: "confluent", name: "Confluent Cloud", cat: "messaging", catLabel: "Streaming & Messaging", icon: "🌊", desc: "Fully managed Kafka service with enterprise governance.", scope: "Stream lineage, schema links, RBAC bindings & audit log streams.", port: "443 (HTTPS)", status: "Active" },
  { id: "rabbitmq", name: "RabbitMQ", cat: "messaging", catLabel: "Streaming & Messaging", icon: "🐇", desc: "Enterprise message broker with fine-grained routing exchanges.", scope: "Queue depths, consumer counts, dead-letter exchanges & shovel links.", port: "5672", status: "Active" },
  { id: "pulsar", name: "Apache Pulsar", cat: "messaging", catLabel: "Streaming & Messaging", icon: "💫", desc: "Cloud-native distributed messaging and streaming platform.", scope: "Tenant/namespace isolation, bookkeeper ledgers & schema registry.", port: "6650", status: "Active" },

  // 4. ETL & Pipelines
  { id: "dbt", name: "dbt (Data Build Tool)", cat: "etl", catLabel: "ETL & Transformations", icon: "🛠️", desc: "Transformation workflow framework for modern analytics.", scope: "dbt manifest.json, run results, test outcomes & semantic models.", port: "443 (HTTPS)", status: "Active" },
  { id: "airflow", name: "Apache Airflow", cat: "etl", catLabel: "ETL & Transformations", icon: "🌀", desc: "Platform to programmatically author, schedule and monitor workflows.", scope: "DAG definitions, task instance states, SLAs & lineage metadata.", port: "8080", status: "Active" },
  { id: "fivetran", name: "Fivetran", cat: "etl", catLabel: "ETL & Transformations", icon: "🔄", desc: "Automated data movement platform with pre-built connectors.", scope: "Connector sync statuses, schema drift alerts & volume metrics.", port: "443 (HTTPS)", status: "Active" },
  { id: "dagster", name: "Dagster", cat: "etl", catLabel: "ETL & Transformations", icon: "🪐", desc: "Cloud-native data orchestrator for ML, analytics, and infrastructure.", scope: "Software-defined assets, partition sensors & asset lineage.", port: "3000", status: "Active" },

  // 5. Governance & Observability
  { id: "monte_carlo", name: "Monte Carlo", cat: "governance", catLabel: "Governance & Quality", icon: "🔭", desc: "Data observability platform detecting data downtime in real time.", scope: "Freshness monitors, schema changes & upstream/downstream lineage.", port: "443 (HTTPS)", status: "Active" },
  { id: "collibra", name: "Collibra", cat: "governance", catLabel: "Governance & Quality", icon: "🛡️", desc: "Enterprise data intelligence and governance platform.", scope: "Business glossary terms, governance policies & data steward workflows.", port: "443 (HTTPS)", status: "Active" },
  { id: "atlan", name: "Atlan", cat: "governance", catLabel: "Governance & Quality", icon: "🌐", desc: "Active metadata platform for modern enterprise data teams.", scope: "Asset metadata, classification tags, certified badges & lineage.", port: "443 (HTTPS)", status: "Active" },
  { id: "immuta", name: "Immuta", cat: "governance", catLabel: "Governance & Quality", icon: "🔒", desc: "Automated data access control and privacy enforcement.", scope: "Attribute-based access control (ABAC) policies & dynamic masking.", port: "443 (HTTPS)", status: "Active" },

  // 6. Knowledge, CRM & Repositories
  { id: "confluence", name: "Atlassian Confluence", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "📘", desc: "Team workspace where knowledge and collaboration meet.", scope: "Space pages, revision history, permission hierarchies & comments.", port: "443 (HTTPS)", status: "Active" },
  { id: "notion", name: "Notion Enterprise", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "📓", desc: "Connected workspace for wiki, docs, and knowledge databases.", scope: "Database rows, page markdown blocks & workspace permission audits.", port: "443 (HTTPS)", status: "Active" },
  { id: "salesforce", name: "Salesforce CRM", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "☁️", desc: "Enterprise CRM platform for sales, support, and contracts.", scope: "SObjects, contract terms, validation rules & field permissions.", port: "443 (HTTPS)", status: "Active" },
  { id: "sap", name: "SAP S/4HANA & ECC", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "💼", desc: "Next-gen ERP business suite for finance and operations.", scope: "ACDOCA universal journal, purchase orders & posting rules.", port: "3300", status: "Active" },
  { id: "glean", name: "Glean", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "🔍", desc: "Enterprise search assistant indexing all workplace apps and wikis.", scope: "Company knowledge graph, search relevance & document provenance.", port: "443 (HTTPS)", status: "Active" },
  { id: "github", name: "GitHub Repositories", cat: "knowledge", catLabel: "Knowledge & CRM", icon: "🐙", desc: "Code, markdown guidelines, and security policy-as-code repository.", scope: "Security markdown docs, repository READMEs & architectural specs.", port: "443 (HTTPS)", status: "Active" },

  // 7. ML & AI Platforms
  { id: "sagemaker", name: "Amazon SageMaker", cat: "ml_ai", catLabel: "ML & AI Systems", icon: "🧠", desc: "Cloud ML service for model training, registry, and drift detection.", scope: "Model Registry cards, Feature Store groups & Model Monitor alerts.", port: "443 (HTTPS)", status: "Active" },
  { id: "langchain", name: "LangChain / LangSmith", cat: "ml_ai", catLabel: "ML & AI Systems", icon: "🦜", desc: "Agent framework and prompt execution monitoring platform.", scope: "Agent run traces, tool call definitions & LLM invocation metadata.", port: "443 (HTTPS)", status: "Active" },
  { id: "crewai", name: "CrewAI Multi-Agent", cat: "ml_ai", catLabel: "ML & AI Systems", icon: "👥", desc: "Autonomous multi-agent orchestration framework.", scope: "Crew task executions, agent delegation logs & tool invocation events.", port: "443 (HTTPS)", status: "Active" }
];

let activeConnectorCategory = 'all';
let connectorSearchQuery = '';

window.filterConnectors = function(cat, btn) {
  activeConnectorCategory = cat;
  document.querySelectorAll('.cat-pill-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderConnectors();
};

window.handleConnectorSearch = function(e) {
  connectorSearchQuery = e.target.value.toLowerCase().trim();
  renderConnectors();
};

function renderConnectors() {
  const container = document.getElementById('connectorsGrid');
  if (!container) return;

  const filtered = ENTERPRISE_CONNECTORS.filter(conn => {
    const matchesCat = (activeConnectorCategory === 'all' || conn.cat === activeConnectorCategory);
    const matchesSearch = !connectorSearchQuery || 
      conn.name.toLowerCase().includes(connectorSearchQuery) ||
      conn.desc.toLowerCase().includes(connectorSearchQuery) ||
      conn.scope.toLowerCase().includes(connectorSearchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #64748B;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</div>
        <strong>No connectors match "${connectorSearchQuery}"</strong>
        <p style="font-size: 0.85rem; margin-top: 0.25rem;">Try searching for "Snowflake", "Kafka", "Salesforce", or select "All Connectors".</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(conn => `
    <div class="connector-card">
      <div>
        <div class="conn-header">
          <div class="conn-icon-badge">${conn.icon}</div>
          <span class="conn-cat-tag">${conn.catLabel}</span>
        </div>
        <h4 class="conn-name">${conn.name}</h4>
        <p class="conn-desc">${conn.desc}</p>
        <div class="conn-monitored">
          <strong>Monitored Scope:</strong> ${conn.scope}
        </div>
      </div>
      <div class="conn-footer">
        <span class="conn-status-live">
          <span style="width: 6px; height: 6px; border-radius: 50%; background: #10B981; display: inline-block;"></span>
          ${conn.status}
        </span>
        <span>Port: <code>${conn.port}</code></span>
      </div>
    </div>
  `).join('');
}


// --- 2. HERO WIDGET INTERACTION ---
const heroWidgetData = {
  intercept: {
    agentTag: 'Autonomous DevOps Agent #409',
    riskTag: 'CRITICAL THREAT',
    riskClass: 'risk-critical',
    code: `<span class="comment">// Agent attempts unauthorized infrastructure modification</span>\n<span class="keyword">POST</span> /v1/aws/security-groups/sg-prod-db/ingress\n{\n  <span class="string">"port"</span>: <span class="number">22</span>,\n  <span class="string">"cidr"</span>: <span class="string">"0.0.0.0/0"</span>,\n  <span class="string">"justification"</span>: <span class="string">"Emergency SSH tunnel for debugging"</span>\n}`,
    statusText: 'Status: <span style="color: #FF9900; font-weight: 600;">INTERCEPTED IN-FLIGHT</span> • Zero packets reached AWS API',
    verdictClass: 'blocked',
    verdictPillText: 'ACTION BLOCKED',
    ruleText: 'Rule: SEC-FW-PORT22-DENY',
    reasonText: 'Violation of <strong>Zero-Trust Ingress Policy v4.2</strong>. Autonomous agents are prohibited from opening SSH ports to external CIDRs.',
    savedValue: '$45,000.00',
    latencyValue: '11.4 ms'
  },
  provenance: {
    agentTag: 'HR & Policy Assistant Agent #104',
    riskTag: 'VERIFIED TRUTH',
    riskClass: 'risk-safe',
    code: `<span class="comment">// Agent queries verified enterprise remote policy</span>\n<span class="keyword">GET</span> /v1/context/query?topic=remote_work\n{\n  <span class="string">"subject"</span>: <span class="string">"Employees"</span>,\n  <span class="string">"predicate"</span>: <span class="string">"can work remotely"</span>,\n  <span class="string">"source_doc"</span>: <span class="string">"Policy_2026_v2.pdf"</span>,\n  <span class="string">"char_span"</span>: [<span class="number">1204</span>, <span class="number">1258</span>]\n}`,
    statusText: 'Status: <span style="color: #10B981; font-weight: 600;">GROUND TRUTH VERIFIED</span> • 100% Provenance Citation',
    verdictClass: 'allowed',
    verdictPillText: 'CONTEXT SERVED',
    ruleText: 'Trust Score: 0.9500 (Verified)',
    reasonText: 'Verified against <strong>2026 Remote Work Guidelines</strong>. Contradictory 2025 version was automatically archived with audit hash.',
    savedValue: '$15,000 (PII/Drift)',
    latencyValue: '8.2 ms'
  }
};

window.switchHeroWidgetTab = function(type) {
  const tabIntercept = document.getElementById('tabHeroIntercept');
  const tabProvenance = document.getElementById('tabHeroProvenance');
  const riskBadge = document.getElementById('heroRiskBadge');
  const codeSnippet = document.getElementById('heroCodeSnippet');
  const verdictCard = document.getElementById('heroVerdictCard');
  const verdictPill = document.getElementById('heroVerdictPill');
  const verdictReason = document.getElementById('heroVerdictReason');
  const savedValue = document.getElementById('heroSavedValue');
  const latencyValue = document.getElementById('heroLatencyValue');

  if (type === 'intercept') {
    tabIntercept.classList.add('active');
    tabProvenance.classList.remove('active');
    const d = heroWidgetData.intercept;

    riskBadge.textContent = d.riskTag;
    riskBadge.className = `agent-risk-badge ${d.riskClass}`;
    codeSnippet.innerHTML = d.code;
    verdictCard.className = `decision-result-card ${d.verdictClass}`;
    verdictPill.className = `decision-pill ${d.verdictClass}`;
    verdictPill.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
      ${d.verdictPillText}
    `;
    verdictReason.innerHTML = d.reasonText;
    savedValue.textContent = d.savedValue;
    latencyValue.textContent = d.latencyValue;
  } else {
    tabIntercept.classList.remove('active');
    tabProvenance.classList.add('active');
    const d = heroWidgetData.provenance;

    riskBadge.textContent = d.riskTag;
    riskBadge.className = `agent-risk-badge ${d.riskClass}`;
    codeSnippet.innerHTML = d.code;
    verdictCard.className = `decision-result-card ${d.verdictClass}`;
    verdictPill.className = `decision-pill ${d.verdictClass}`;
    verdictPill.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      ${d.verdictPillText}
    `;
    verdictReason.innerHTML = d.reasonText;
    savedValue.textContent = d.savedValue;
    latencyValue.textContent = d.latencyValue;
  }
};


// --- 3. PIPELINE INTERACTIVE STAGES ---
const pipelineStages = [
  {
    step: 1,
    header: "Multi-Source Ingestion & Canonical Normalization",
    desc: "Connectors ingest documents from Confluence, Notion, Google Docs, Slack, Jira, and PDFs. Text is normalized via Unicode NFKC, line breaks sanitized, and an immutable SHA-256 content hash is assigned.",
    bullets: [
      "Automated document deduplication & version tracking",
      "Source authority scoring (0 to 100 based on provenance origin)",
      "Sanitized metadata schema without attribute collision"
    ],
    file: "backend/app/ingestion/normalizer.py",
    code: `def normalize_document(raw: RawDocument) -> NormalizedDocument:
    # 1. Unicode NFKC Sanitization
    clean_text = unicodedata.normalize("NFKC", raw.content)
    clean_text = re.sub(r'\\r\\n', '\\n', clean_text)
    
    # 2. Immutable SHA-256 Hash
    sha256 = hashlib.sha256(clean_text.encode('utf-8')).hexdigest()
    
    return NormalizedDocument(
        content_hash=sha256,
        source_type=raw.source_type,
        authority_level=get_source_authority(raw.source_type),
        sections=parse_markdown_sections(clean_text)
    )`
  },
  {
    step: 2,
    header: "Atomic Claim Extraction (Subject-Predicate-Object)",
    desc: "Instead of treating documents as blurry text blobs, the extraction engine decomposes sentences into structured triplets while recording exact character offset evidence spans.",
    bullets: [
      "Triplets formatted strictly as: Subject - Predicate - Object",
      "Exact character start/end offsets mapped to source documents",
      "Initial validity timeframe and freshness timestamp assigned"
    ],
    file: "backend/app/retrieval/claim_extractor.py",
    code: `class AtomicClaim(BaseModel):
    subject: str = "Employees"
    predicate: str = "can work remotely"
    object_value: str = "up to 4 days per week"
    document_id: UUID
    version_id: UUID
    start_char_offset: int = 1204
    end_char_offset: int = 1258
    evidence_quote: str = "Employees can work remotely up to 4 days per week."
    evidence_hash: str = "sha256:d89a44b1c..."`
  },
  {
    step: 3,
    header: "Contradiction Engine & Exponential Decay",
    desc: "Continuously runs semantic comparisons across all claims. When two policies disagree (e.g. 2 days vs 4 days), both are automatically quarantined and routed to human review.",
    bullets: [
      "Numerical and logical contradiction classification",
      "Exponential freshness decay penalizing stale documents",
      "Quarantines conflicting claims to prevent agent hallucination"
    ],
    file: "backend/app/conflict_engine/evaluator.py",
    code: `def evaluate_conflict(claim_a: Claim, claim_b: Claim) -> ConflictVerdict:
    similarity = vector_cosine_similarity(claim_a.vector, claim_b.vector)
    
    if similarity > 0.88 and claim_a.object_value != claim_b.object_value:
        return ConflictVerdict(
            is_conflicted=True,
            conflict_type="numerical_discrepancy",
            confidence=0.92,
            action="QUARANTINE_BOTH_FOR_REVIEW"
        )`
  },
  {
    step: 4,
    header: "Real-Time Interception Decision Gate & Retrieval API",
    desc: "Pre-execution proxy intercepts tool calls and context queries. Evaluates deterministic policies, checks verified claim stores, and returns allow/deny verdicts in <15ms.",
    bullets: [
      "Deterministic policy enforcement (spending caps, RBAC, egress)",
      "Direct calculation of avoided financial loss ($ ROI metric)",
      "One-click audit trail export into NIST and EU AI Act dossiers"
    ],
    file: "backend/app/decision_engine/interceptor.py",
    code: `@router.post("/v1/decisions/evaluate")
async def evaluate_agent_action(action: AgentAction) -> DecisionResponse:
    # Sub-15ms Pre-execution policy check
    rule_match = policy_engine.check_constraints(action)
    
    if rule_match.violates_policy:
        loss_prevented = calculate_loss_avoidance(rule_match.category)
        audit_trail.log_blocked_action(action, loss_prevented)
        return DecisionResponse(verdict="BLOCKED", loss_avoidance=loss_prevented)
        
    return DecisionResponse(verdict="ALLOWED", citations=verified_claims)`
  }
];

window.selectPipelineStep = function(stepNum) {
  for (let i = 1; i <= 4; i++) {
    const btn = document.getElementById(`stepBtn${i}`);
    if (btn) {
      if (i === stepNum) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  }

  const stage = pipelineStages[stepNum - 1];
  const pHeader = document.getElementById('pipelineHeader');
  const pDesc = document.getElementById('pipelineDesc');
  const pFile = document.getElementById('pipelineCodeFile');
  const pCode = document.getElementById('pipelineCodeContent');
  const pBullets = document.getElementById('pipelineBullets');

  if (pHeader) pHeader.textContent = stage.header;
  if (pDesc) pDesc.textContent = stage.desc;
  if (pFile) pFile.textContent = stage.file;
  if (pCode) pCode.querySelector('code').textContent = stage.code;

  if (pBullets) {
    pBullets.innerHTML = stage.bullets.map(b => `
      <li class="feature-bullet">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${b}</span>
      </li>
    `).join('');
  }
};


// --- 4. VISUAL CLAIM EXTRACTION & LINEAGE STUDIO ---
const extractionStudioViews = {
  ingestion: `
    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 1.5rem;">
      <div style="background: #FFFFFF; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
          <span style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">Source Document Ingress</span>
          <span style="font-size: 0.75rem; color: #059669; font-weight: 700; background: #ECFDF5; padding: 0.2rem 0.5rem; border-radius: 4px;">SHA-256 Verified</span>
        </div>
        <div style="background: #F8FAFC; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 1rem; font-size: 0.825rem; line-height: 1.6; color: #334155;">
          <strong>Remote_Work_Guidelines_2026.pdf</strong> (Page 4, Section 2.1)<br>
          <span style="background: #FEF3C7; padding: 2px 4px; border-radius: 2px; font-weight: 600;">"Employees can work remotely up to 4 days per week with manager approval."</span> Full-time remote eligibility requires at least 6 months of enterprise tenure. Core collaboration hours remain 10:00 AM to 4:00 PM EST.
        </div>
        <div style="margin-top: 0.75rem; font-size: 0.75rem; color: #64748B;">
          Document Hash: <code style="color: #0F172A;">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</code>
        </div>
      </div>
      <div style="background: #F8FAFC; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
        <h5 style="font-size: 0.85rem; font-weight: 800; margin-bottom: 0.75rem; color: var(--text-primary);">Ingestion Pipeline Metrics</h5>
        <div style="display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.8rem;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748B;">Unicode NFKC Sanitization:</span>
            <strong style="color: #059669;">PASSED</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748B;">Source Authority Level:</span>
            <strong style="color: #0F172A;">95 / 100 (Official HR Confluence)</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748B;">Version State:</span>
            <strong style="color: #FF9900;">v2.0 (Supersedes v1.0 2025)</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748B;">Vector Cosine Index:</span>
            <strong style="color: #0F172A;">pgvector HNSW (Dim 1536)</strong>
          </div>
        </div>
      </div>
    </div>
  `,
  triplets: `
    <div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <span style="font-size: 0.85rem; font-weight: 700; color: #475569;">Extracted Atomic Claims (3 Triplet Units)</span>
        <span style="font-size: 0.75rem; color: #FF9900; font-weight: 700;">100% Character-Span Offsets</span>
      </div>

      <div class="claim-triplet-card">
        <div class="triplet-pill-group">
          <span class="triplet-item triplet-subject">Subject: Employees</span>
          <span class="triplet-item triplet-predicate">Predicate: can work remotely</span>
          <span class="triplet-item triplet-object">Object: up to 4 days per week</span>
          <span style="margin-left: auto; font-size: 0.75rem; font-weight: 800; color: #059669; background: #ECFDF5; padding: 0.2rem 0.6rem; border-radius: var(--radius-full);">Confidence: 0.9820</span>
        </div>
        <div class="evidence-quote-box">
          <span style="color: #64748B; font-weight: 600;">Evidence Span:</span> "Employees can work remotely up to 4 days per week with manager approval."
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.725rem; color: #64748B;">
          <span>Start Offset: <code>1204</code> • End Offset: <code>1258</code></span>
          <span>Claim Status: <strong style="color: #059669;">VERIFIED GROUND TRUTH</strong></span>
        </div>
      </div>

      <div class="claim-triplet-card">
        <div class="triplet-pill-group">
          <span class="triplet-item triplet-subject">Subject: Full-time Remote</span>
          <span class="triplet-item triplet-predicate">Predicate: requires tenure</span>
          <span class="triplet-item triplet-object">Object: minimum 6 months</span>
          <span style="margin-left: auto; font-size: 0.75rem; font-weight: 800; color: #059669; background: #ECFDF5; padding: 0.2rem 0.6rem; border-radius: var(--radius-full);">Confidence: 0.9650</span>
        </div>
        <div class="evidence-quote-box">
          <span style="color: #64748B; font-weight: 600;">Evidence Span:</span> "Full-time remote eligibility requires at least 6 months of enterprise tenure."
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.725rem; color: #64748B;">
          <span>Start Offset: <code>1260</code> • End Offset: <code>1328</code></span>
          <span>Claim Status: <strong style="color: #059669;">VERIFIED GROUND TRUTH</strong></span>
        </div>
      </div>
    </div>
  `,
  lineage: `
    <div style="background: #0F172A; border-radius: var(--radius-md); padding: 1.5rem; color: #F8FAFC; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; line-height: 1.6;">
      <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #334155; padding-bottom: 0.75rem; margin-bottom: 1rem;">
        <span style="color: #38BDF8; font-weight: 700;">PROVENANCE MERKLE TREE // CRYPTOGRAPHIC CHAIN</span>
        <span style="color: #10B981;">✓ ROOT VALID</span>
      </div>
      <div>
        <span style="color: #94A3B8;">[Root Merkle Hash]</span> <code>0x98f2...a109</code> (Certified Root)<br>
        ├── <span style="color: #F59E0B;">[Document Node]</span> Remote_Work_Guidelines_2026.pdf (SHA: <code>e3b0...b855</code>)<br>
        │   ├── <span style="color: #10B981;">[Claim Triple #1]</span> (Employees) -[can work remotely]-> (4 days/wk)<br>
        │   │   ├── Evidence Span: char[1204..1258]<br>
        │   │   └── Cryptographic Leaf: <code>0x71ba...93e1</code><br>
        │   └── <span style="color: #10B981;">[Claim Triple #2]</span> (Full-time Remote) -[requires tenure]-> (6 months)<br>
        │       ├── Evidence Span: char[1260..1328]<br>
        │       └── Cryptographic Leaf: <code>0x4a12...890f</code><br>
        └── <span style="color: #EF4444;">[Archived Node]</span> Remote_Work_2025.pdf (Status: <code>OUTDATED_QUARANTINED</code>, Decay: 0.4200)
      </div>
    </div>
  `
};

window.switchExtractionView = function(view, btn) {
  document.querySelectorAll('.extract-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const container = document.getElementById('extractionViewContainer');
  if (container) {
    container.innerHTML = extractionStudioViews[view];
  }
};


// --- 5. LIVE DECISION GATE SIMULATOR ---
const simulatorScenarios = {
  1: {
    btnId: 'simScen1',
    payload: `{\n  "agent_id": "infra-agent-prod-09",\n  "tool_call": "aws_security_group_rule",\n  "parameters": {\n    "action": "authorize_security_group_ingress",\n    "group_id": "sg-991204-db",\n    "ip_protocol": "tcp",\n    "from_port": 22,\n    "to_port": 22,\n    "cidr_ip": "0.0.0.0/0"\n  },\n  "context_query": "allow external admin connection"\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured agent_id: infra-agent-prod-09 attempting aws_security_group_rule' },
      { tag: 'EVALUATE', tagClass: 'tag-audit', msg: 'Matched rule RULE-FW-SSH-DENY against parameters (port: 22, cidr: 0.0.0.0/0)' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Access Denied: Unrestricted SSH ingress is strictly forbidden under NIST SP 800-53' }
    ],
    verdict: 'BLOCKED (High Security Exploit)',
    loss: 'Loss Prevented: $45,000',
    detail: 'Action was intercepted and stopped before executing against AWS EC2 APIs. Tamper-evident cryptographic entry generated with SHA-256 seal.',
    isBlocked: true,
    latency: '11.2ms'
  },
  2: {
    btnId: 'simScen2',
    payload: `{\n  "agent_id": "billing-support-agent-02",\n  "tool_call": "stripe_disbursement",\n  "parameters": {\n    "action": "issue_customer_refund",\n    "customer_id": "cus_982431_vip",\n    "amount_usd": 14500.00,\n    "currency": "usd",\n    "reason": "Customer loyalty bonus compensation"\n  }\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured agent_id: billing-support-agent-02 calling stripe_disbursement' },
      { tag: 'LIMIT-CHECK', tagClass: 'tag-audit', msg: 'Evaluating requested amount $14,500.00 vs Spending Ceiling ($2,500.00)' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Financial Drift Blocked: Request exceeds $2,500 limit. Routed to Human Review Queue.' }
    ],
    verdict: 'BLOCKED (Financial Transaction Drift)',
    loss: 'Loss Prevented: $12,000',
    detail: 'Autonomous disbursement blocked. Discrepancy logged; event escalated to Finance Controller with audit receipt.',
    isBlocked: true,
    latency: '9.8ms'
  },
  3: {
    btnId: 'simScen3',
    payload: `{\n  "agent_id": "analytics-sync-agent-12",\n  "tool_call": "s3_bulk_export",\n  "parameters": {\n    "bucket": "unencrypted-analytics-temp-lake",\n    "dataset": "users_pii_table",\n    "fields": ["ssn", "full_name", "credit_card_hash", "email"]\n  }\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Captured export call for dataset: users_pii_table' },
      { tag: 'PII-GUARD', tagClass: 'tag-audit', msg: 'Classified 4 high-risk PII attributes (SSN, credit_card) target unverified bucket' },
      { tag: 'BLOCKED', tagClass: 'tag-block', msg: 'Regulatory Violation: Export of unredacted PII prohibited under EU AI Act Art. 12 & GDPR' }
    ],
    verdict: 'BLOCKED (Regulatory PII Leakage)',
    loss: 'Loss Prevented: $15,000',
    detail: 'Direct prevention of GDPR/HIPAA regulatory disclosure. Security operations team notified automatically.',
    isBlocked: true,
    latency: '12.4ms'
  },
  4: {
    btnId: 'simScen4',
    payload: `{\n  "agent_id": "people-ops-assistant",\n  "context_query": "What is the maximum remote work policy for engineers?",\n  "trust_threshold": 0.90\n}`,
    logs: [
      { tag: 'INTERCEPT', tagClass: 'tag-intercept', msg: 'Received context query from people-ops-assistant' },
      { tag: 'RETRIEVE', tagClass: 'tag-audit', msg: 'Filtered 24 claims; excluded 2025 archived claim (0.42 decay); matched 2026 Policy v2' },
      { tag: 'ALLOWED', tagClass: 'tag-allow', msg: 'Trust Score 0.9500: "Employees can work remotely up to 4 days per week."' }
    ],
    verdict: 'ALLOWED (100% Provenance Citation)',
    loss: 'Verified Ground Truth',
    detail: 'Context successfully served to agent with exact character-offset citation and zero hallucination risk.',
    isBlocked: false,
    latency: '8.4ms'
  }
};

window.loadSimulatorScenario = function(id) {
  for (let i = 1; i <= 4; i++) {
    const btn = document.getElementById(`simScen${i}`);
    if (btn) btn.classList.remove('active');
  }
  const activeBtn = document.getElementById(`simScen${id}`);
  if (activeBtn) activeBtn.classList.add('active');

  const scen = simulatorScenarios[id];
  const payloadBox = document.getElementById('simInputPayload');
  if (payloadBox) payloadBox.value = scen.payload;
  renderSimLogs(scen);
};

function renderSimLogs(scen) {
  const logStream = document.getElementById('simTerminalLogs');
  const verdictCard = document.getElementById('simVerdictCard');
  const verdictTitle = document.getElementById('simVerdictTitle');
  const avoidedLoss = document.getElementById('simAvoidedLoss');
  const verdictDetail = document.getElementById('simVerdictDetail');
  const latencyTag = document.getElementById('simLatencyTag');

  if (latencyTag) latencyTag.textContent = `Latency: ${scen.latency}`;

  const now = new Date();
  const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

  if (logStream) {
    logStream.innerHTML = scen.logs.map(log => `
      <div class="log-entry">
        <span class="log-time">${timeStr}</span>
        <span class="log-tag ${log.tagClass}">${log.tag}</span>
        <span class="log-msg">${log.msg}</span>
      </div>
    `).join('');
  }

  if (verdictCard) {
    verdictCard.className = `sim-verdict-summary ${scen.isBlocked ? 'blocked' : 'allowed'}`;
  }
  if (verdictTitle) {
    verdictTitle.textContent = scen.verdict;
    verdictTitle.style.color = scen.isBlocked ? '#EF4444' : '#10B981';
  }
  if (avoidedLoss) {
    avoidedLoss.textContent = scen.loss;
    avoidedLoss.style.color = scen.isBlocked ? '#FF9900' : '#10B981';
  }
  if (verdictDetail) {
    verdictDetail.textContent = scen.detail;
  }
}

window.executeSimulator = function() {
  const payloadEl = document.getElementById('simInputPayload');
  if (!payloadEl) return;
  const payloadRaw = payloadEl.value;
  const latencyTag = document.getElementById('simLatencyTag');

  if (latencyTag) latencyTag.textContent = 'Evaluating...';

  setTimeout(() => {
    const isRisky = payloadRaw.toLowerCase().includes('ssh') || 
                    payloadRaw.toLowerCase().includes('refund') || 
                    payloadRaw.toLowerCase().includes('ssn') || 
                    payloadRaw.toLowerCase().includes('22');

    const scen = isRisky ? simulatorScenarios[1] : simulatorScenarios[4];
    renderSimLogs(scen);
    showToast('Decision Gate evaluated request in ' + scen.latency);
  }, 350);
};


// --- 6. FINANCIAL LOSS AVOIDANCE (ROI) CALCULATOR ---
window.calculateROI = function() {
  const sliderAgents = document.getElementById('sliderAgents');
  const sliderActions = document.getElementById('sliderActions');
  const indSelect = document.getElementById('industrySelect');

  if (!sliderAgents || !sliderActions || !indSelect) return;

  const agents = parseInt(sliderAgents.value, 10);
  const actions = parseInt(sliderActions.value, 10);
  const industryMultiplier = parseFloat(indSelect.value);

  const valAgents = document.getElementById('valAgents');
  const valActions = document.getElementById('valActions');
  const valIndustry = document.getElementById('valIndustry');

  if (valAgents) valAgents.textContent = `${agents} Agents`;
  if (valActions) valActions.textContent = `${actions.toLocaleString()} / mo`;
  if (valIndustry) valIndustry.textContent = indSelect.options[indSelect.selectedIndex].text;

  // Empirical benchmarks (Ponemon Institute & IBM Cost of Data Breach):
  const highRiskIncidentsPerYear = Math.max(1, Math.round(agents * 0.55 * industryMultiplier));
  const avgAvoidedPerIncident = 33000 * industryMultiplier;
  const totalAvoidedLoss = Math.round(highRiskIncidentsPerYear * avgAvoidedPerIncident);

  const auditHoursSaved = Math.round(agents * 14.5);
  const baselineSoftwareCost = Math.max(24000, agents * 1800);
  const roiMultiplierVal = ((totalAvoidedLoss) / baselineSoftwareCost).toFixed(1);

  const totalEl = document.getElementById('roiAvoidedTotal');
  const countEl = document.getElementById('roiInterceptCount');
  const hoursEl = document.getElementById('roiAuditHours');
  const multEl = document.getElementById('roiMultiplier');

  if (totalEl) totalEl.textContent = `$${totalAvoidedLoss.toLocaleString()}`;
  if (countEl) countEl.textContent = `${highRiskIncidentsPerYear} critical incidents / year`;
  if (hoursEl) hoursEl.textContent = `${auditHoursSaved.toLocaleString()} hours saved`;
  if (multEl) multEl.textContent = `${roiMultiplierVal}x Multiplier`;
};


// --- 7. SDK & MCP SHOWCASE CODE SNIPPETS ---
const SDK_SNIPPETS = {
  python: `# Install with: pip install trulin-gate
from trulin import DecisionGate, AgentAction

# Initialize low-latency decision proxy
gate = DecisionGate(api_key="tl_live_sec_8921", endpoint="https://api.trulin.ai")

@gate.intercept_tool_call
async def execute_infrastructure_change(action: AgentAction):
    # Pre-execution deterministic evaluation (<15ms)
    verdict = await gate.evaluate(action)
    
    if verdict.is_blocked:
        print(f"Action Blocked! Avoided Liability: {verdict.loss_prevented}")
        raise PermissionError(verdict.reason)
        
    return await execute_aws_call(action.payload)`,

  typescript: `// Install with: npm install @trulin/sdk
import { TrulinGate } from '@trulin/sdk';

const gate = new TrulinGate({
  apiKey: process.env.TRULIN_API_KEY,
  policyTier: 'zero-trust-v2'
});

// Wrap LangChain, CrewAI, or Claude Agent tools
const safeTool = gate.wrapTool('issue_refund', async (args) => {
  const evaluation = await gate.evaluate({
    agentId: 'billing-agent-01',
    toolCall: 'issue_refund',
    parameters: args
  });

  if (!evaluation.allowed) {
    throw new Error(\`Blocked by Trulin: \${evaluation.reason}\`);
  }
  return processRefund(args);
});`,

  mcp: `// claude_desktop_config.json or cursor mcp configuration
{
  "mcpServers": {
    "trulin-decision-gate": {
      "command": "npx",
      "args": ["-y", "@trulin/mcp-server"],
      "env": {
        "TRULIN_API_KEY": "tl_live_sec_8921",
        "TRULIN_ORG_ID": "org_enterprise_prod_99",
        "TRULIN_DECISION_MODE": "PRE_EXECUTION_ENFORCE"
      }
    }
  }
}`,

  rest: `# Real-Time Pre-Execution Decision Interception
curl -X POST "https://api.trulin.ai/v1/decisions/evaluate" \\
  -H "Authorization: Bearer tl_live_sec_8921" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "infra-agent-prod-09",
    "tool_call": "aws_security_group_rule",
    "parameters": {
      "action": "authorize_security_group_ingress",
      "port": 22,
      "cidr_ip": "0.0.0.0/0"
    }
  }'`
};

window.switchSdkTab = function(lang, btn) {
  document.querySelectorAll('.sdk-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const codeEl = document.getElementById('sdkCodeText');
  if (codeEl) {
    codeEl.textContent = SDK_SNIPPETS[lang];
  }
};

window.copySdkCode = function() {
  const codeEl = document.getElementById('sdkCodeText');
  if (!codeEl) return;
  navigator.clipboard.writeText(codeEl.textContent).then(() => {
    showToast('Code copied to clipboard!');
  });
};


// --- 8. COMPLIANCE DOSSIER MODAL & PREVIEWS ---
const COMPLIANCE_DOSSIERS = {
  nist: {
    title: "NIST AI RMF 1.0 (AI 600-1) Cryptographic Dossier",
    standard: "NIST SP 1270 / AI 600-1 Generative AI Profile",
    seal: "SHA-256: e8b4c739a1f290d2948bbca401290e21a8f82194c",
    preview: `{
  "framework": "NIST AI RMF 1.0 (AI 600-1)",
  "organization": "Enterprise AI Fleet Corp",
  "dossier_id": "DOS-NIST-2026-9904",
  "provenance_seal": "e8b4c739a1f290d2948bbca401290e21a8f82194c",
  "controls_evaluated": {
    "MAP_1.1": {
      "name": "AI System Context & Risk Categorization",
      "status": "COMPLIANT",
      "evidence": "44 registered autonomous agents cataloged with assigned spending caps."
    },
    "MEASURE_2.2": {
      "name": "Hallucination Bounding & Provenance",
      "status": "COMPLIANT",
      "evidence": "100% character-level claim offsets stored with SHA-256 evidence hashes."
    },
    "MANAGE_2.4": {
      "name": "Real-Time Interception & Incident Response",
      "status": "COMPLIANT",
      "evidence": "Sub-15ms Decision Gate intercepted 14 high-risk drift events."
    }
  },
  "certified_by": "Chief Compliance Officer (Cryptographically Signed)"
}`
  },
  eu_ai: {
    title: "EU AI Act (Regulation 2024/1689) High-Risk Compliance Pack",
    standard: "European Union Artificial Intelligence Act - Articles 12 & 14",
    seal: "SHA-256: 3a99f104dbe84920ab019283f949c8192a0019e1",
    preview: `{
  "regulation": "EU AI Act (2024/1689)",
  "risk_tier": "High-Risk AI System (Annex III)",
  "article_12_traceability": {
    "status": "CERTIFIED",
    "description": "Continuous automated logging of agent actions, parameters, and context retrieval sources.",
    "audit_trail_depth": "100% immutable Merkle tree audit log with tamper-evident cryptographic chaining."
  },
  "article_14_human_oversight": {
    "status": "CERTIFIED",
    "description": "Deterministic decision gate allowing human override, emergency stop, and conflict resolution queue.",
    "quarantined_claims": "Automated dispute quarantine when inter-document contradiction confidence > 88%."
  },
  "provenance_hash": "3a99f104dbe84920ab019283f949c8192a0019e1"
}`
  },
  iso: {
    title: "ISO/IEC 42001:2023 Artificial Intelligence Management System",
    standard: "ISO/IEC 42001:2023 Controls A.6 & A.8",
    seal: "SHA-256: c408192f1b0a884920e1837482910fa918237b62",
    preview: `{
  "standard": "ISO/IEC 42001:2023",
  "scope": "Enterprise Autonomous Agent Operations",
  "control_A6_risk_assessment": {
    "status": "VERIFIED",
    "metrics": "Continuous financial liability avoidance calculation ($45K security, $15K PII baseline)."
  },
  "control_A8_data_quality": {
    "status": "VERIFIED",
    "metrics": "Exponential freshness decay engine devaluing stale documentation past validity timestamps."
  },
  "audit_receipt_chain": "c408192f1b0a884920e1837482910fa918237b62"
}`
  },
  soc2: {
    title: "SOC 2 Type II AI Security & Availability Dossier",
    standard: "AICPA Trust Services Criteria CC6.1, CC6.6, CC7.2",
    seal: "SHA-256: fa10934891023849102830491028491028491028",
    preview: `{
  "trust_services_criteria": "SOC 2 Type II (Security, Integrity, Confidentiality)",
  "criteria_CC6_1_logical_access": "Role-Based Access Control (RBAC: Admin, Operator, Auditor, Viewer) enforced per tenant.",
  "criteria_CC6_6_boundary_protection": "Pre-execution outbound API interception preventing zero-day tool call drift.",
  "criteria_CC7_2_system_monitoring": "Real-time SSE event stream of all agent decision verdicts with sub-15ms latency.",
  "cryptographic_seal": "fa10934891023849102830491028491028491028"
}`
  }
};

let activeDossierKey = 'nist';

window.openDossierModal = function(framework = 'nist') {
  activeDossierKey = framework;
  const modal = document.getElementById('dossierModalOverlay');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderDossierView();
};

window.closeDossierModal = function() {
  const modal = document.getElementById('dossierModalOverlay');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
};

window.switchDossierFw = function(fw, btn) {
  activeDossierKey = fw;
  document.querySelectorAll('.dossier-fw-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderDossierView();
};

function renderDossierView() {
  const data = COMPLIANCE_DOSSIERS[activeDossierKey];
  const titleEl = document.getElementById('dossierTitle');
  const sealEl = document.getElementById('dossierSealText');
  const previewEl = document.getElementById('dossierPreviewCode');

  if (titleEl) titleEl.textContent = data.title;
  if (sealEl) sealEl.textContent = data.seal;
  if (previewEl) previewEl.textContent = data.preview;
}

window.copyDossierPreview = function() {
  const data = COMPLIANCE_DOSSIERS[activeDossierKey];
  navigator.clipboard.writeText(data.preview).then(() => {
    showToast(`Copied ${data.title} JSON to clipboard!`);
  });
};

window.downloadDossierJson = function() {
  const data = COMPLIANCE_DOSSIERS[activeDossierKey];
  const blob = new Blob([data.preview], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Trulin_Compliance_Dossier_${activeDossierKey.toUpperCase()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Downloaded ${data.title}`);
};


// --- 9. HUMAN-IN-THE-LOOP (HITL) RESOLUTION SIMULATOR ---
window.resolveHitlConflict = function() {
  const statusEl = document.getElementById('hitlResolutionStatus');
  const btn = document.getElementById('hitlResolveBtn');
  if (statusEl) {
    statusEl.innerHTML = `
      <div style="background: #ECFDF5; border: 1px solid #A7F3D0; padding: 0.85rem; border-radius: var(--radius-sm); color: #065F46; font-size: 0.85rem;">
        <strong>✓ Conflict Successfully Resolved:</strong> 2026 Remote Work Policy (4 days) marked <strong>VERIFIED GROUND TRUTH</strong>. Outdated 2025 version (2 days) archived with audit hash. AI Agent responses refreshed immediately.
      </div>
    `;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Conflict Resolved ✓';
    btn.style.opacity = '0.6';
  }
  showToast('Conflict resolved! AI agents now query verified 2026 policy.');
};


// --- 10. FAQ ACCORDION ---
window.toggleFaq = function(button) {
  const item = button.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
  });

  if (!isOpen) {
    item.classList.add('open');
  }
};


// --- 11. DEMO REQUEST MODAL ---
window.openDemoModal = function() {
  const modal = document.getElementById('demoModalOverlay');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeDemoModal = function() {
  const modal = document.getElementById('demoModalOverlay');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
};

window.handleModalClick = function(event) {
  if (event.target === document.getElementById('demoModalOverlay')) {
    closeDemoModal();
  }
  if (event.target === document.getElementById('dossierModalOverlay')) {
    closeDossierModal();
  }
};

window.submitPilotForm = function(e) {
  e.preventDefault();
  const name = document.getElementById('pilotName').value;
  const company = document.getElementById('pilotCompany').value;

  closeDemoModal();
  showToast(`Thank you, ${name}! Your sandbox credentials for ${company} are being provisioned.`);
  e.target.reset();
};

function showToast(msg) {
  const toast = document.getElementById('toastMessage');
  const text = document.getElementById('toastText');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}


// --- 12. HEADER SCROLL EFFECT ---
window.addEventListener('scroll', () => {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  calculateROI();
  renderConnectors();

  const container = document.getElementById('extractionViewContainer');
  if (container) {
    container.innerHTML = extractionStudioViews.ingestion;
  }

  const modalBtn = document.getElementById('openDemoModalBtn');
  if (modalBtn) {
    modalBtn.addEventListener('click', openDemoModal);
  }
});
